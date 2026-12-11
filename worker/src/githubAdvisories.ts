export const GITHUB_ADVISORIES = [
  {
    "cve": "GHSA-x9gr-mm2r-m58r",
    "cveID": "GHSA-x9gr-mm2r-m58r",
    "slug": "ghsa-x9gr-mm2r-m58r",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Unauthenticated invite re-send ignores permissions and `invite_url` allow list, enabling takeover of pending accounts",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 6.8,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "POST /users/invite re-sends the invitation of a user who is already invited with the same role without any permission check, and without checking invite_url against USER_INVITE_URL_ALLOW_LIST. Any caller, unauthenticated included, who knows the email of a pending invitee and the UUID of its role can have a fresh invitation mailed to the invitee, with a link to a URL they control.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.9.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x9gr-mm2r-m58r"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-xgmw-vgg5-rr4v",
    "cveID": "GHSA-xgmw-vgg5-rr4v",
    "slug": "ghsa-xgmw-vgg5-rr4v",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.NETCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-135352 - Microsoft QUIC Remote Code Execution Vulnerability",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 9.8,
    "severity": "Critical",
    "cwe": "CWE-416",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components. A vulnerability in MsQuic receive-path reference handling during path updates affects .NET QUIC support on Windows.",
    "requiredAction": "Upgrade Microsoft.NETCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xgmw-vgg5-rr4v"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-135352",
    "cveID": "CVE-2026-135352",
    "slug": "cve-2026-135352",
    "vendor": ".NET (NuGet)",
    "product": "microsoft.native.quic.msquic.schannel",
    "name": "MsQuic use-after-free in NEWCONNECTIONID processing allows remote code execution",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 9.8,
    "severity": "Critical",
    "cwe": "CWE-416",
    "ransomware": false,
    "description": "Use after free in Microsoft QUIC allows an unauthorized attacker to execute code over a network.",
    "requiredAction": "Upgrade microsoft.native.quic.msquic.schannel to version 2.5.14 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4jrm-58g5-fxfv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135352"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-149199",
    "cveID": "CVE-2026-149199",
    "slug": "cve-2026-149199",
    "vendor": ".NET (NuGet)",
    "product": "CliInvoke",
    "name": "CliInvoke has argument injection via missing option terminator in RunnerConfigurationFactory non-shell branch",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-88",
    "ransomware": false,
    "description": "The CliInvoke runner factory has a missing argument-terminator flaw on its non-shell runner code path. When a caller uses RunnerConfigurationFactory.CreateRunnerConfiguration (v3.x) or the equivalent RunnerProcessFactory (v2.x) with a runner that is not detected as PowerShell or cmd (for example, sudo, doas, pkexec, runas), the factory composes the runner's argument vector by appending...",
    "requiredAction": "Upgrade CliInvoke to version 2.10.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h4rx-7jm8-fr3g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149199"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-g5c8-w9fp-h5vm",
    "cveID": "GHSA-g5c8-w9fp-h5vm",
    "slug": "ghsa-g5c8-w9fp-h5vm",
    "vendor": "npm",
    "product": "convex-helpers",
    "name": "convex-helpers stream and paginator cursors can bypass index range constraints",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "In convex-helpers before 0.1.127, the paginate() method of the stream helper (convex-helpers/server/stream) and the paginator helper (convex-helpers/server/pagination) may not validate the cursor / endCursor it receives against the index range the query was declared with.",
    "requiredAction": "Upgrade convex-helpers to version 0.1.127 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g5c8-w9fp-h5vm"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77566",
    "cveID": "CVE-2026-77566",
    "slug": "cve-2026-77566",
    "vendor": "Go",
    "product": "devguard · l3montree-dev",
    "name": "DevGuard: Cross-tenant webhook hijacking and deletion: missing organization-ownership check on webhook update/delete",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-285",
    "ransomware": false,
    "description": "The webhook update and delete operations resolve the target webhook integration solely by its identifier and never verify that it belongs to the organization in the request path. An authenticated user who is only an administrator of their own organization can therefore modify or delete webhook integrations belonging to any other organization, given knowledge of the target webhook's UUID.",
    "requiredAction": "Upgrade devguard · l3montree-dev to version 1.9.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gxhm-8569-26mq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77566"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77563",
    "cveID": "CVE-2026-77563",
    "slug": "cve-2026-77563",
    "vendor": "Go",
    "product": "devguard · l3montree-dev",
    "name": "DevGuard: Remote Code Execution via config files (checkov)",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-440",
    "ransomware": false,
    "description": "DevGuard allows repository administrators to supply scanner configuration files that are consumed by the DevGuard scanner (e.g. in the CI/CD pipeline) during security scans.",
    "requiredAction": "Upgrade devguard · l3montree-dev to version 1.9.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pr5r-qq8m-ppjq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77563"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77527",
    "cveID": "CVE-2026-77527",
    "slug": "cve-2026-77527",
    "vendor": "Go",
    "product": "devguard · l3montree-dev",
    "name": "DevGuard: Missing server-side validation of dependency-proxy \"Minimum release age\" allows silently disabling the cooldown supply-chain protection",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 6,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "The “Minimum release age” (cooldown period) of the dependency proxy / dependency firewall is a supply-chain protection: it blocks package versions that were published more recently than the configured number of hours, mitigating attacks that rely on freshly published malicious package versions. The value is range-checked only in the UI (min={0}) and is not validated server-side.",
    "requiredAction": "Upgrade devguard · l3montree-dev to version 1.9.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-479r-gv45-rqj9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77527"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-95858",
    "cveID": "CVE-2026-95858",
    "slug": "cve-2026-95858",
    "vendor": "npm",
    "product": "@circleci/mcp-server-circleci",
    "name": "CircleCI MCP Server: Remote transport serves to unauthenticated non-browser clients when request auth is disabled (Host/Origin bypass)",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 9,
    "severity": "Critical",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "@circleci/mcp-server-circleci's remote (Streamable HTTP/SSE) transport supports a shared-token deployment mode (REQUIRE_REQUEST_TOKEN=false) where the org's CircleCI Personal API Token lives on the server and callers don't present a credential. This mode is only safe if the port is reachable only from a trusted network — but nothing enforced that.",
    "requiredAction": "Upgrade @circleci/mcp-server-circleci to version 0.19.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xv5j-cwgj-22r4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-95858"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-87007",
    "cveID": "CVE-2026-87007",
    "slug": "cve-2026-87007",
    "vendor": "Rust (Cargo)",
    "product": "crw-renderer",
    "name": "fastCRW: SSRF via JS-Rendering (CDP) Tiers Bypasses URL Safety Filter in crw Allows Attacker to Read Internal Network Responses via Open Redirect",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-441",
    "ransomware": false,
    "description": "Summary In crw-server, the SSRF allow/deny-list (crw_core::url_safety) is enforced only once, against the caller-supplied url, before the request is dispatched to a renderer; the CDP-driven JS-rendering tiers (LightPanda — the default JS renderer — and Chrome) then drive the target page via Page.navigate and follow every subsequent redirect, JS-triggered navigation, and in-page XHR/fetch entirely...",
    "requiredAction": "Upgrade crw-renderer to version 0.30.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5jp3-339h-vxqw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-87007"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-95857",
    "cveID": "CVE-2026-95857",
    "slug": "cve-2026-95857",
    "vendor": "npm",
    "product": "@circleci/mcp-server-circleci",
    "name": "CircleCI MCP Server: Path Traversal / Arbitrary File Write",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "The get_build_failure_logs and download_usage_api_data tools accept an outputDir parameter that is passed directly to fs.mkdirSync() and fs.writeFileSync() without path validation, allowing arbitrary directory creation and file writes anywhere the MCP server process has filesystem access. The find_underused_resource_classes tool has the same gap on the read side via csvFilePath.",
    "requiredAction": "Upgrade @circleci/mcp-server-circleci to version 0.19.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4pxc-9x5p-39fc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-95857"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-87003",
    "cveID": "CVE-2026-87003",
    "slug": "cve-2026-87003",
    "vendor": "Go",
    "product": "gortex · zzet",
    "name": "Gortex: Symlink Following in Indexer File-Walk Allows Out-of-Repo Content Disclosure via search_text",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 5.5,
    "severity": "Medium",
    "cwe": "CWE-59",
    "ransomware": false,
    "description": "An improper link resolution flaw in gortex's repository indexer allows a symlinked file entry pointing outside the indexed repository root to be silently walked, content-indexed, and later served verbatim — including to a fully out-of-root target — by the search_text MCP tool's live re-read sink, which never applies the project's own guardSymlinkWithinRepo confinement check.",
    "requiredAction": "Upgrade gortex · zzet to version 0.63.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6vhf-4wcm-2r83"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-87003"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-87001",
    "cveID": "CVE-2026-87001",
    "slug": "cve-2026-87001",
    "vendor": "npm",
    "product": "openlore",
    "name": "OpenLore: Path Traversal in OpenLore Spec-Generation Writer via Unsanitized LLM-Derived domain Field",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "Summary: An attacker who controls the content of a repository analyzed by openlore generate can cause the OpenSpec spec-generation pipeline to write attacker-influenced Markdown to an arbitrary filesystem path outside the target project, because the domain value returned by the Stage-3 LLM extraction call is used verbatim to build a spec's output path with no traversal sanitization and no...",
    "requiredAction": "Upgrade openlore to version 2.1.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5j8x-q7q6-58j5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-87001"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-97383",
    "cveID": "CVE-2026-97383",
    "slug": "cve-2026-97383",
    "vendor": "Pip",
    "product": "AbstractIntegratedModule",
    "name": "AbstractIntegratedModule: Exposed authentication Security Vulnerability in the P2P Layer",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 5.7,
    "severity": "Medium",
    "cwe": "CWE-532",
    "ransomware": false,
    "description": "- AbstractIntegratedModule has a Vulnerability in its P2P Layer using Socket based comms, The Vulnerability includes: - Vulnerability — auth token logged in plaintext in specific edge Cases during production (line 5929) CONFIRMED: print(f'|| Authenticating agent: {agent_id} with token: {token}') logger.info(f\"[==] Authenticating agent: {agent_id} with token: {token}\") Both stdout AND log file...",
    "requiredAction": "Upgrade AbstractIntegratedModule to version 0.8.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fph3-ppxq-vg3g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-97383"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-75515",
    "cveID": "CVE-2026-75515",
    "slug": "cve-2026-75515",
    "vendor": "Pip",
    "product": "async-upnp-client",
    "name": "async-upnp-client: SSRF via unvalidated service URLs and weak discovery-location validation",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 3.1,
    "severity": "Low",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "A malicious UPnP device on the local network — or an attacker able to inject SSDP responses — can cause an application using async-upnp-client to issue HTTP requests to arbitrary internal or external hosts, including cloud-metadata endpoints (169.254.169.254), loopback services, and other internal systems. Two weaknesses contribute: 1. Unvalidated service URLs (primary).",
    "requiredAction": "Upgrade async-upnp-client to version 0.47.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-94v4-2fvf-ff8p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-75515"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-96635",
    "cveID": "CVE-2026-96635",
    "slug": "cve-2026-96635",
    "vendor": "Composer",
    "product": "adminneo-org/adminneo",
    "name": "AdminNeo: X-Forwarded-Prefix open redirect",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "AdminNeo's reverse-proxy support prepends the client-supplied X-Forwarded-Prefix header to $_SERVER[\"REQUEST_URI\"] on every request, with no configuration gate and no validation.",
    "requiredAction": "Upgrade adminneo-org/adminneo to version 5.5.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r2r4-v3vq-qv2g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-96635"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-86057",
    "cveID": "CVE-2026-86057",
    "slug": "cve-2026-86057",
    "vendor": "Pip",
    "product": "btrfs-backup-ng",
    "name": "btrfs-backup-ng: Raw-target encryption silently ignored — backups written in plaintext",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 6.7,
    "severity": "Medium",
    "cwe": "CWE-311",
    "ransomware": false,
    "description": "A raw target (raw:// / raw+ssh://) configured with encrypt = \"gpg\" or encrypt = \"openssl_enc\" was written unencrypted. The configuration loader dropped the encrypt / gpg_recipient / gpg_keyring / openssl_cipher settings, so the raw endpoint received no encryption method and produced plaintext stream files — with no error or warning.",
    "requiredAction": "Upgrade btrfs-backup-ng to version 0.8.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vr25-6vrh-869j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-86057"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85280",
    "cveID": "CVE-2026-85280",
    "slug": "cve-2026-85280",
    "vendor": "Go",
    "product": "swag (yamlutils) · go-openapi",
    "name": "go-openapi swag: Uncontrolled resource consumption via YAML anchor/alias expansion in YAMLToJSON (\"billion laughs\") (DoS)",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "yamlutils.YAMLToJSON resolves YAML anchor/alias references by re-walking and re-expanding the aliased node tree on every reference (yamlNode, case yaml.AliasNode), rather than memoizing already-resolved aliases. A YAML document with a short chain of anchors, each does not benefit from the stdlib decoder's built-in max-nesting-depth guard (in place since Go 1.15).",
    "requiredAction": "Upgrade swag (yamlutils) · go-openapi to version 0.27.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hwp8-w8pv-xq8f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85280"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85710",
    "cveID": "CVE-2026-85710",
    "slug": "cve-2026-85710",
    "vendor": "npm",
    "product": "middleware-if-unless",
    "name": "middleware-if-unless: Route Cache Collision Enables Authentication Middleware Bypass",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-288",
    "ransomware": false,
    "description": "The fastHashEndpoints() function in middleware-if-unless v1.6.0 (index.js:20–34) computes router cache keys using only the endpoint array's length, first element, and last element. Two arrays that share the same length, first, and last endpoints but differ in any middle element produce an identical cache key.",
    "requiredAction": "Upgrade middleware-if-unless to version 1.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qh3v-q696-68m4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85710"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85998",
    "cveID": "CVE-2026-85998",
    "slug": "cve-2026-85998",
    "vendor": "Go",
    "product": "sdns · semihalev",
    "name": "sdns: CD-bit query poisons shared cache - Bogus records served to validating (CD=0) clients",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-345",
    "ransomware": false,
    "description": "A validating sdns instance (dnssec = \"on\") does not isolate the DNSSEC validation state of cached data across the CD (Checking Disabled) bit. A single query with CD=1 for a Bogus (validation-failing) name causes sdns to cache the unvalidated answer and then serve it as NOERROR to subsequent CD=0 queries — which, per DNSSEC, must receive SERVFAIL.",
    "requiredAction": "Upgrade sdns · semihalev to version 1.7.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g5mh-6738-qgh9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85998"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85997",
    "cveID": "CVE-2026-85997",
    "slug": "cve-2026-85997",
    "vendor": "Go",
    "product": "sdns · semihalev",
    "name": "sdns: Ghost-domain attack with prefetch after parent delegation withdrawal",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-672",
    "ransomware": false,
    "description": "There appears to be a ghost-domain behavior in SDNS when cache prefetch is enabled. In a local Docker lab, after the parent zone had already withdrawn the delegation for loop.ghostzone. and was returning NXDOMAIN for descendants, SDNS still refreshed the former child-side NS RRset from the old child authoritative server and continued returning positive answers below the withdrawn child.",
    "requiredAction": "Upgrade sdns · semihalev to version 1.7.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mqfw-f48p-2vc8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85997"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-67532",
    "cveID": "CVE-2026-67532",
    "slug": "cve-2026-67532",
    "vendor": "npm",
    "product": "@frontmcp/auth",
    "name": "FrontMCP: Transparent JWT Issuer and Audience Validation Bypass in `@frontmcp/auth` and `@frontmcp/sdk`",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "verifyTransparentToken() in @frontmcp/auth v1.4.0 extracts the iss claim from the unverified JWT payload and appends it to the issuer allowlist passed to jose's jwtVerify. This makes the issuer check a tautology — a token's own claimed issuer is always accepted — allowing any token signed by a configured JWKS key to authenticate regardless of its actual issuer.",
    "requiredAction": "Upgrade @frontmcp/auth to version 1.5.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hvvp-67p3-j379"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-67532"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85991",
    "cveID": "CVE-2026-85991",
    "slug": "cve-2026-85991",
    "vendor": "Go",
    "product": "deja-vu · vshulcz",
    "name": "deja-vu: Agent config backups can expose credentials and crafted session IDs can alter resume commands",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 6.7,
    "severity": "Medium",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "Two security weaknesses were found while reviewing deja-vu's trust boundaries around agent-config installation and session resume. Both are present in the current v0.12.0 release and in main at 0134378914a99f989f14ed8089fa88cc075e4663 (2026-07-18). 1. deja install creates long-lived .bak copies of agent configuration files with mode 0644, and creates new agent config files with mode 0644.",
    "requiredAction": "Upgrade deja-vu · vshulcz to version 0.13.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x885-hr98-9crg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85991"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85989",
    "cveID": "CVE-2026-85989",
    "slug": "cve-2026-85989",
    "vendor": "npm",
    "product": "@tinyhttp/res",
    "name": "tinyhttp: Open Redirect via Backslash Preservation in @tinyhttp/res",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "_A vulnerability exists in the @tinyhttp/res package where the setLocationHeader function fails to properly encode or reject backslash (\\) characters in the authority portion of a URL.",
    "requiredAction": "Upgrade @tinyhttp/res to version 2.2.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8q4p-mhxr-fq83"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85989"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85722",
    "cveID": "CVE-2026-85722",
    "slug": "cve-2026-85722",
    "vendor": "npm",
    "product": "@tinyhttp/send",
    "name": "tinyhttp: Path Traversal in `res.sendFile()` and `res.download()` when `root` option is not specified.",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-23",
    "ransomware": false,
    "description": "res.sendFile() and res.download() in @tinyhttp/send v2.2.5 fail to check for directory traversal sequences (../) when the root option is omitted. This allows an attacker to read any file on the server filesystem accessible to the Node.js process (including /etc/passwd).",
    "requiredAction": "Upgrade @tinyhttp/send to version 2.2.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6j45-w2wp-gg6g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85722"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85276",
    "cveID": "CVE-2026-85276",
    "slug": "cve-2026-85276",
    "vendor": "Pip",
    "product": "braintrust",
    "name": "Braintrust: LiteLLM instrumentation may record provider credentials in Braintrust trace metadata",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-532",
    "ransomware": false,
    "description": "An implementation bug in Braintrust-maintained LiteLLM instrumentation caused most keyword arguments passed directly to instrumented LiteLLM calls to be included in Braintrust span metadata.",
    "requiredAction": "Upgrade braintrust to version 0.28.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xwg7-7579-vg67"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85276"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85273",
    "cveID": "CVE-2026-85273",
    "slug": "cve-2026-85273",
    "vendor": "npm",
    "product": "braintrust",
    "name": "Braintrust: Claude Agent SDK instrumentation may record API keys in Braintrust trace metadata",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-532",
    "ransomware": false,
    "description": "An implementation bug in Braintrust-maintained Claude Agent SDK instrumentation caused API keys passed directly through query({ options: { apiKey } }) to be included in Braintrust span metadata. This was not the result of a supply chain attack or a compromise of the npm package, build, or publishing process.",
    "requiredAction": "Upgrade braintrust to version 3.23.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h8xp-g5cq-35xw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85273"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63631",
    "cveID": "CVE-2026-63631",
    "slug": "cve-2026-63631",
    "vendor": "Go",
    "product": "hub · kubeflow",
    "name": "Kubeflow Model Registry allows cross-tenant access through an overly broad Istio authorization policy",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 9.9,
    "severity": "Critical",
    "cwe": "CWE-668",
    "ransomware": false,
    "description": "The Kubeflow Model Registry core REST server performs no authentication or authorization of its own. It never reads the caller identity; the only Authorization reference anywhere in the server is a CORS allowlist. Tenancy is meant to be enforced by deploying one Model Registry per profile namespace and by the Istio AuthorizationPolicy shipped in options/istio.",
    "requiredAction": "Upgrade hub · kubeflow to version 0.3.11 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r7g8-78wq-m666"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63631"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63185",
    "cveID": "CVE-2026-63185",
    "slug": "cve-2026-63185",
    "vendor": "Pip",
    "product": "bracex",
    "name": "Bracex: Denial of Service via Exponential-Time Backtracking on Unbalanced Braces",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "bracex expands a brace pattern such as a{1,2}b into a list of strings (['a1b', 'a2b']). The library provides a limit option (default 1000) that controls expansion, including the documented ability to disable it with limit=0. When the parser encounters a { that does not form a valid group, it rewinds and re-parses the remainder of the string from the next character.",
    "requiredAction": "Upgrade bracex to version 3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f5rx-pv38-28f9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63185"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-82400",
    "cveID": "CVE-2026-82400",
    "slug": "cve-2026-82400",
    "vendor": "npm",
    "product": "@opena2a/aim-sdk",
    "name": "OpenA2A AIM: Delegation verification does not enforce the signed expiry window (expired delegations verify as valid)",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-613",
    "ransomware": false,
    "description": "verifyDelegation and verifyDelegationChain in @opena2a/aim-sdk verified a delegation's Ed25519 signature, delegator-to-key identity binding, and scope narrowing, but never evaluated the delegation's signed expiresAt / createdAt window. As a result an expired delegation still verified as valid, and in a chain a child delegation could remain valid after its parent had expired.",
    "requiredAction": "Upgrade @opena2a/aim-sdk to version 1.0.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m735-6r63-9h7q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-82400"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-81512",
    "cveID": "CVE-2026-81512",
    "slug": "cve-2026-81512",
    "vendor": "Pip",
    "product": "holocron-sync",
    "name": "Holocron: Remote code execution via git ext:: transport in a crafted webhook clone URL (holocron-sync --webhook)",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 6.7,
    "severity": "Medium",
    "cwe": "CWE-88",
    "ransomware": false,
    "description": "The webhook listener passes the push event's repository.clone_url unsanitized into git clone (sync_one_repo → _ensure_local_mirror in src/holocron/mirror.py). Because the value is not restricted to an http(s) URL, a clone_url using git's ext:: transport — e.g. ext::sh -c \"id\" — causes git to execute an arbitrary command on the host.",
    "requiredAction": "Upgrade holocron-sync to version 1.4.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-82ww-mx23-fmq6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-81512"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-81514",
    "cveID": "CVE-2026-81514",
    "slug": "cve-2026-81514",
    "vendor": "Pip",
    "product": "holocron-sync",
    "name": "Holocron: GitHub token exfiltration via a crafted webhook clone URL host (holocron-sync --webhook)",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 4.9,
    "severity": "Medium",
    "cwe": "CWE-522",
    "ransomware": false,
    "description": "GitHubProvider.get_remote_url (src/holocron/providers/github.py) injects the configured GitHub OAuth token into the clone URL's host without verifying the host. A crafted clone_url such as causes Holocron to send oauth2:<GITHUB_TOKEN>@attacker.example, disclosing the token (commonly a repo-scoped PAT with full read/write to the victim's private repositories) to an attacker-controlled server.",
    "requiredAction": "Upgrade holocron-sync to version 1.4.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fcw5-h6vw-hqqh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-81514"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-81513",
    "cveID": "CVE-2026-81513",
    "slug": "cve-2026-81513",
    "vendor": "Pip",
    "product": "holocron-sync",
    "name": "Holocron: Path traversal / arbitrary file write via a crafted webhook repository name (holocron-sync --webhook)",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 4.9,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "repository.name is used as a filesystem path component (os.path.join(storage, f\"{name}.git\") in src/holocron/mirror.py) with no validation. A crafted name containing ../ or an absolute path escapes the configured storage directory, causing git to write a mirror (and optional sidecar checkout of attacker-controlled repository content) to an attacker-chosen location.",
    "requiredAction": "Upgrade holocron-sync to version 1.4.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wwxm-35r5-c6vw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-81513"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62981",
    "cveID": "CVE-2026-62981",
    "slug": "cve-2026-62981",
    "vendor": "Pip",
    "product": "bracex",
    "name": "Bracex: Denial of Service via Omission of Empty Comma-Slot Counting",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "bracex expands a brace pattern such as a{1,2}b into a list of strings (['a1b', 'a2b']). The library provides a limit option (default 1000) that controls expansion, including the documented ability to disable it with limit=0. An empty slot in a group (produced by ,,, a leading ,, or a trailing ,) is added to the output without incrementing the counter.",
    "requiredAction": "Upgrade bracex to version 2.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q3p5-v4g2-85hm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62981"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62980",
    "cveID": "CVE-2026-62980",
    "slug": "cve-2026-62980",
    "vendor": "Pip",
    "product": "bracex",
    "name": "Bracex: Denial of Service via Uncontrolled Recursion When Gathering Literals",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "bracex expands a brace pattern such as a{1,2}b into a list of strings (['a1b', 'a2b']). The library provides a limit option (default 1000) that controls expansion, including the documented ability to disable it with limit=0. The library gathers a run of literal characters by wrapping the partial result in a new generator for each character.",
    "requiredAction": "Upgrade bracex to version 2.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-88pj-cgpg-492r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62980"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77402",
    "cveID": "CVE-2026-77402",
    "slug": "cve-2026-77402",
    "vendor": "Composer",
    "product": "spiral/framework",
    "name": "Spiral Framework: Session id path traversal in spiral/session leading to arbitrary file write",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 9.8,
    "severity": "Critical",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "The HTTP session component takes the session id straight from the client-supplied sid cookie. The id validator Session::validID() was inert because it compared the result of preg_match() with !== false: preg_match() returns 1 on match, 0 on no match and false only on an engine error, so the allowlist accepted every string, including one containing path separators and .. segments.",
    "requiredAction": "Upgrade spiral/framework to version 3.13.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c84m-p8px-4wpx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77402"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-81191",
    "cveID": "CVE-2026-81191",
    "slug": "cve-2026-81191",
    "vendor": "Java (Maven)",
    "product": "io.micronaut.grpc:micronaut-protobuff-json-support",
    "name": "Micronaut gRPC JSON proxy aggregates unbounded server-streaming responses into memory",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "The JSON-to-gRPC proxy in protobuff-json-support can aggregate an unbounded server-streaming response in memory. A request to an exposed streaming method is collected into a List<Message>, then converted into a second list of JSON strings and one joined JSON array before the HTTP response is returned.",
    "requiredAction": "Upgrade io.micronaut.grpc:micronaut-protobuff-json-support to version 4.13.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mq5m-fmj8-28hr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-81191"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77624",
    "cveID": "CVE-2026-77624",
    "slug": "cve-2026-77624",
    "vendor": "Go",
    "product": "kargo · akuity",
    "name": "Kargo: Privilege escalation via Generic Resource Creation API Endpoints",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 9.3,
    "severity": "Critical",
    "cwe": "CWE-269",
    "ransomware": false,
    "description": "GHSA-wp4p-hr79-q4g8 fixed a privilege-escalation flaw in Kargo's project-scoped RBAC API by adding a per-request check that verifies a requester already holds every permission they confer. That check lives in Kargo's dedicated Role-management layer.",
    "requiredAction": "Upgrade kargo · akuity to version 1.9.10 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xx8h-gw9m-m95p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77624"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77623",
    "cveID": "CVE-2026-77623",
    "slug": "cve-2026-77623",
    "vendor": "Go",
    "product": "kargo · akuity",
    "name": "Kargo: Missing Authorization Vulnerability in Generic Resource Creation API Endpoints",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "Kargo's authorization model includes a promote verb -- a non-standard Kubernetes \"dolphin verb\" -- that controls which Stages a user may promote Freight to.",
    "requiredAction": "Upgrade kargo · akuity to version 1.9.10 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f72x-6fm6-94rq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77623"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62678",
    "cveID": "CVE-2026-62678",
    "slug": "cve-2026-62678",
    "vendor": "npm",
    "product": "kanban",
    "name": "Kanban: Command Execution via `runCommand` API is possible through DNS Rebinding",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-306",
    "ransomware": false,
    "description": "The runCommand tRPC endpoint executes arbitrary shell commands with shell: true. The server does not validate the Host header, making it vulnerable to DNS rebinding. Using DNS rebinding, a remote attacker with zero access can reach this endpoint. Requires tricking the user into visiting a URL.",
    "requiredAction": "Upgrade kanban to version 0.1.66 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-33x2-jv8j-4cxv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62678"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62359",
    "cveID": "CVE-2026-62359",
    "slug": "cve-2026-62359",
    "vendor": "Java (Maven)",
    "product": "de.tk.opensource:secon-tool",
    "name": "secon-tool: Sender Impersonation via Certificate Issuer Validation Gap",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "Certificate‑issuer validation gap leading to sender impersonation. A Sender Impersonation flaw enables an enrolled participant (i.e. a legitimate user whose certificate is stored in the recipient’s directory) to forge a SECON message that the receiver authenticates as coming from any other participant.",
    "requiredAction": "Upgrade de.tk.opensource:secon-tool to version 1.2.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qfq7-8jgh-2272"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62359"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62358",
    "cveID": "CVE-2026-62358",
    "slug": "cve-2026-62358",
    "vendor": "Java (Maven)",
    "product": "de.tk.opensource:secon-tool",
    "name": "secon-tool: Signature Verification Bypass via Unsigned CMS Message",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-347",
    "ransomware": false,
    "description": "A signature‑verification bypass accepts unsigned CMS messages as genuine. Who is impacted? – Any client that uses secon‑tool ≤ v1.2.1 to process inbound messages signed and encrypted using the GKV SECON security interface (Anlage 16) – Deployments that gate submission at the transport layer (enrolled-sender certificate) are less exposed; the library-level defect remains, but the...",
    "requiredAction": "Upgrade de.tk.opensource:secon-tool to version 1.2.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2c7x-4vwq-c58v"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62358"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77562",
    "cveID": "CVE-2026-77562",
    "slug": "cve-2026-77562",
    "vendor": "Go",
    "product": "devguard · l3montree-dev",
    "name": "DevGuard: Cross-tenant write to vulnerability events: missing object-level authorization on dependency-vuln event creation",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 6,
    "severity": "Medium",
    "cwe": "CWE-285",
    "ransomware": false,
    "description": "The endpoint that creates vulnerability events (status changes and comments) does not verify that the targeted vulnerability belongs to the asset in the request path, and the route is missing the object-level role check that all comparable mutating routes enforce. Root causes: 1. The vulnerability is loaded by primary key only.",
    "requiredAction": "Upgrade devguard · l3montree-dev to version 1.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2r59-v6hw-47v8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77562"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63480",
    "cveID": "CVE-2026-63480",
    "slug": "cve-2026-63480",
    "vendor": "Go",
    "product": "devguard · l3montree-dev",
    "name": "DevGuard: Path traversal in in-toto supply-chain link upload allows authenticated project members to write arbitrary files on the DevGuard server",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "The in-toto supply-chain attestation endpoint accepts a free-form filename field that is stored verbatim and later used to write files to disk without sanitization, enabling any authenticated project member to write attacker-controlled bytes to an arbitrary path writable by the DevGuard process. Endpoint: `",
    "requiredAction": "Upgrade devguard · l3montree-dev to version 1.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-55x7-cxhh-m8j3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63480"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77515",
    "cveID": "CVE-2026-77515",
    "slug": "cve-2026-77515",
    "vendor": "Composer",
    "product": "riari/laravel-forum",
    "name": "Laravel Forum: Stored XSS in Pending Approval queue (blade-tailwind preset)",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Summary ------- Content submitted to a moderated category is stored without sanitization and later displayed without escaping in the moderator's Pending Approval review queue. Every other view in the package escapes post content via a Forum::render() helper - these two views don't.",
    "requiredAction": "Upgrade riari/laravel-forum to version 7.0.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xwh8-95w6-jjqc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77515"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-136570",
    "cveID": "CVE-2026-136570",
    "slug": "cve-2026-136570",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.NETCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-136570 - .NET Denial of Service Vulnerability",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components. Unbounded caching of JSON property names in System.Text.Json can exhaust memory and cause a denial of service.",
    "requiredAction": "Upgrade Microsoft.NETCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mr7c-36pq-2g89"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-136570"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133301",
    "cveID": "CVE-2026-133301",
    "slug": "cve-2026-133301",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.NETCore.App.Runtime.linux-arm",
    "name": "Microsoft Security Advisory CVE-2026-133301 - .NET Security Feature Bypass Vulnerability",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-693",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components. Incorrect TLS channel-binding calculation on Linux can weaken authentication protections.",
    "requiredAction": "Upgrade Microsoft.NETCore.App.Runtime.linux-arm to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jwwr-vjj5-fwh3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133301"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133284",
    "cveID": "CVE-2026-133284",
    "slug": "cve-2026-133284",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.NETCore.App.Runtime.linux-arm",
    "name": "Microsoft Security Advisory CVE-2026-133284 - .NET Security Feature Bypass Vulnerability",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-299",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components. Improper OCSP response validation on Linux can allow TLS certificate authentication to be bypassed.",
    "requiredAction": "Upgrade Microsoft.NETCore.App.Runtime.linux-arm to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qq45-j3hf-6c4j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133284"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133290",
    "cveID": "CVE-2026-133290",
    "slug": "cve-2026-133290",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.NETCore.App.Runtime.linux-arm",
    "name": "Microsoft Security Advisory CVE-2026-133290 - ASP.NET Core Elevation of Privilege Vulnerability",
    "dateAdded": "2026-12-11",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-290",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. On Linux, Negotiate authentication can fail to bind LDAP security identifiers to the authenticated Kerberos principal, allowing an authenticated attacker to elevate privileges.",
    "requiredAction": "Upgrade Microsoft.NETCore.App.Runtime.linux-arm to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h75v-rcgg-854x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133290"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133289",
    "cveID": "CVE-2026-133289",
    "slug": "cve-2026-133289",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-133289 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. Costly Unicode normalization in ASP.NET Core Identity can be triggered with crafted input to consume excessive CPU and cause a denial of service.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fq9x-gv3c-8fxr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133289"
      }
    ],
    "source": "GITHUB"
  }
];
