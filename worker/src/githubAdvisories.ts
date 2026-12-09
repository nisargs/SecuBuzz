export const GITHUB_ADVISORIES = [
  {
    "cve": "GHSA-3hmc-phch-vq53",
    "cveID": "GHSA-3hmc-phch-vq53",
    "slug": "ghsa-3hmc-phch-vq53",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus Vulnerable to Unauthenticated Denial of Service via GraphQL Alias Amplification of Expensive Health Check Resolver",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "The GraphQL specification permits a single query to repeat the same field multiple times using aliases, with each alias resolved independently by default. Directus did not deduplicate resolver invocations within a single request, meaning each alias triggered a full, independent execution of the underlying resolver.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.7.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3hmc-phch-vq53"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-7w35-v7pm-5hfg",
    "cveID": "GHSA-7w35-v7pm-5hfg",
    "slug": "ghsa-7w35-v7pm-5hfg",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus Has GraphQL Alias Amplification Denial of Service Due to Missing Query Cost/Complexity Limits",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Directus' GraphQL endpoints (/graphql and /graphql/system) did not deduplicate resolver invocations within a single request.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.7.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7w35-v7pm-5hfg"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-95856",
    "cveID": "CVE-2026-95856",
    "slug": "cve-2026-95856",
    "vendor": "npm",
    "product": "@circleci/mcp-server-circleci",
    "name": "CircleCI MCP Server: Unauthenticated command injection in run_evaluation_tests leads to RCE in the CircleCI runner",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 9.5,
    "severity": "Critical",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "The run_evaluation_tests tool builds a CircleCI pipeline configuration from caller-supplied input and submits it to the CircleCI API for execution. The promptFiles[].fileName parameter is declared as an unconstrained string and is interpolated, unquoted, into shell commands inside that configuration.",
    "requiredAction": "Upgrade @circleci/mcp-server-circleci to version 0.16.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m9x7-h9px-p447"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-95856"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-95855",
    "cveID": "CVE-2026-95855",
    "slug": "cve-2026-95855",
    "vendor": "npm",
    "product": "@circleci/mcp-server-circleci",
    "name": "CircleCI MCP Server: DNS rebinding allows invocation of MCP tools using the server-held PAT",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 9,
    "severity": "Critical",
    "cwe": "CWE-346",
    "ransomware": false,
    "description": "The local MCP server did not validate the Host/Origin headers on incoming requests. A malicious webpage could use a DNS rebinding attack to bypass the browser-to-localhost boundary and reach a user's local MCP server endpoint, invoking MCP tools using the server-held Personal Access Token (PAT) without the user's knowledge or consent.",
    "requiredAction": "Upgrade @circleci/mcp-server-circleci to version 0.17.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jwj7-74jh-p5c4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-95855"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-95854",
    "cveID": "CVE-2026-95854",
    "slug": "cve-2026-95854",
    "vendor": "npm",
    "product": "@circleci/mcp-server-circleci",
    "name": "CircleCI MCP Server: Missing destructiveHint annotations on destructive MCP tools",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 4.4,
    "severity": "Medium",
    "cwe": "CWE-269",
    "ransomware": false,
    "description": "The MCP tools run_pipeline, rerun_workflow, and run_rollback_pipeline were not annotated with destructiveHint, meaning MCP clients and hosts had no machine-readable signal that invoking these tools could trigger irreversible or high-impact actions (e.g., re-running or rolling back a CI pipeline).",
    "requiredAction": "Upgrade @circleci/mcp-server-circleci to version 0.18.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8xjg-jpfh-5257"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-95854"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-71484",
    "cveID": "CVE-2026-71484",
    "slug": "cve-2026-71484",
    "vendor": "npm",
    "product": "@contract-case/case-connector",
    "name": "ContractCase: Unauthenticated Local gRPC Plugin Load RCE via Unsanitized dynamic import()",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.3,
    "severity": "High",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "@contract-case/case-connector@0.29.1 starts an unauthenticated gRPC server on loopback when executed. The LOAD_PLUGIN request handler passes the caller-supplied moduleNames field directly into a Node.js dynamic import() call without any validation of the module specifier.",
    "requiredAction": "Upgrade @contract-case/case-connector to version 0.30.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q786-2x7v-hqmc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-71484"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-q27g-6v5j-m8v3",
    "cveID": "GHSA-q27g-6v5j-m8v3",
    "slug": "ghsa-q27g-6v5j-m8v3",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus's S3 assets become unavailable after a burst of malformed transformations",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "When making many malformed transformation requests at once, at some point, all assets are being served as 403.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.7.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q27g-6v5j-m8v3"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-hf4r-j8mx-g7pj",
    "cveID": "GHSA-hf4r-j8mx-g7pj",
    "slug": "ghsa-hf4r-j8mx-g7pj",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus's S3 assets become unavailable after a burst of HEAD requests",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "There's some tools that use Directus to sync content and assets. Some of those tools use HEAD method, like Shopify, to check the existence of files. Although, when making many HEAD requests at once, at some point, all assets are being served as 403.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.7.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hf4r-j8mx-g7pj"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-xmvp-c3mm-c5m6",
    "cveID": "GHSA-xmvp-c3mm-c5m6",
    "slug": "ghsa-xmvp-c3mm-c5m6",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus tokens are not redacted in Flow logs, exposing session credentials to all admin",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 4.5,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "When using Directus Flows with the WebHook trigger, all incoming request details are logged including security sensitive data like access and refresh tokens in cookies.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.7.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xmvp-c3mm-c5m6"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-mpqv-hhgh-5rvm",
    "cveID": "GHSA-mpqv-hhgh-5rvm",
    "slug": "ghsa-mpqv-hhgh-5rvm",
    "vendor": "npm",
    "product": "@wbce-d9/app",
    "name": "d9: Directus allows privilege escalation using Share feature",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5,
    "severity": "Medium",
    "cwe": "CWE-269",
    "ransomware": false,
    "description": "When sharing an item, user can specify an arbitrary role. It allows user to use a higher-privileged role to see fields that otherwise the user should not be able to see.",
    "requiredAction": "Upgrade @wbce-d9/app to version 11.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mpqv-hhgh-5rvm"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-113777",
    "cveID": "CVE-2026-113777",
    "slug": "cve-2026-113777",
    "vendor": "npm",
    "product": "@saulx/utils",
    "name": "Saulx Utils: Prototype pollution possible in deepMerge and deepMergeArrays",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.3,
    "severity": "High",
    "cwe": "CWE-1321",
    "ransomware": false,
    "description": "@saulx/utils versions <= 6.7.2 are vulnerable to server-side prototype pollution (CWE-1321) in the deepMergeArrays() and deepMerge() functions within node.js environments. When either function processes an object derived from untrusted input via JSON.pares(), a proto key is recursively assigned onto Object.prototype, polluting the prototype of all objects in the running process.",
    "requiredAction": "Upgrade @saulx/utils to version 6.7.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h939-v5pf-p5xq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-113777"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-r4h7-v3cc-86rw",
    "cveID": "GHSA-r4h7-v3cc-86rw",
    "slug": "ghsa-r4h7-v3cc-86rw",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus is vulnerable to sensitive data exposure as user data is not being redacted when logged",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 4.2,
    "severity": "Medium",
    "cwe": "CWE-532",
    "ransomware": false,
    "description": "When using Directus Flows to handle CRUD events for users it is possible to log the incoming data to console using the \"Log to Console\" operation and a template string.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.7.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r4h7-v3cc-86rw"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145479",
    "cveID": "CVE-2026-145479",
    "slug": "cve-2026-145479",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Client-controlled `id` on file create becomes the storage-key prefix; prefix-based delete/replace can affect other objects",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 6.8,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "On file create, the id field is only auto-generated when empty, so a client-supplied id flows directly into the storage key. Delete and replace operate on the key prefix, not the exact key. By choosing a short or prefixing id, a caller with create permission can create a record whose deletion also removes unrelated objects sharing that prefix.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.7.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9v9p-pxh4-qxj9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145479"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-115583",
    "cveID": "CVE-2026-115583",
    "slug": "cve-2026-115583",
    "vendor": "Go",
    "product": "imgproxy (v4) · imgproxy",
    "name": "imgproxy: SVG sanitizer bypass: javascript: href on anchor elements survives sanitization",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "There is a cross-site scripting (XSS) vulnerability in imgproxy's SVG sanitization logic. When IMGPROXY_SANITIZE_SVG is enabled, the sanitizer correctly strips dangerous tags and event handler attributes, but it fails to filter javascript: scheme URIs in href attributes on elements.",
    "requiredAction": "Upgrade imgproxy (v4) · imgproxy to version 4.0.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-96f3-j94p-x9jv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-115583"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-115581",
    "cveID": "CVE-2026-115581",
    "slug": "cve-2026-115581",
    "vendor": "Go",
    "product": "imgproxy (v4) · imgproxy",
    "name": "imgproxy: custom BMP loader heap buffer overflow causes remote process crash",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-122",
    "ransomware": false,
    "description": "The decoder accepts arbitrary BMP bit depths for uncompressed BI_RGB input, routes every value greater than or equal to 24 through its 24/32-bit row generator, allocates a row buffer sized for at most four bytes per pixel, and then reads a row sized from the attacker-controlled bit depth.",
    "requiredAction": "Upgrade imgproxy (v4) · imgproxy to version 4.0.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-55vq-g34m-xp8f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-115581"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-123350",
    "cveID": "CVE-2026-123350",
    "slug": "cve-2026-123350",
    "vendor": "Java (Maven)",
    "product": "io.kestra:kestra",
    "name": "Kestra permits execution of soft-deleted flows",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "Deleting a flow in Kestra (DELETE /api/v1/{tenant}/flows/{namespace}/{id}) is a soft delete: it writes a new flow revision with deleted = true. After deletion the flow disappears from the UI, from flow listings/search, and from GET .../flows/{namespace}/{id} (which returns 404).",
    "requiredAction": "Upgrade io.kestra:kestra to version 1.3.39 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-52wv-cgfg-4j6x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-123350"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-123349",
    "cveID": "CVE-2026-123349",
    "slug": "cve-2026-123349",
    "vendor": "Java (Maven)",
    "product": "io.kestra:kestra",
    "name": "Kestra: Unauthenticated flow/namespace enumeration oracle in Kestra webhook endpoint via distinguishable \"Flow not found\" vs \"Webhook not found\" responses",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "Kestra's webhook-trigger execution endpoint, GET|POST|PUT /api/v1/{tenant}/executions/webhook/{namespace}/{id}/{key}, is intentionally unauthenticated (its path prefix is listed in kestra.server.basic-auth.open-urls so external systems can fire webhooks).",
    "requiredAction": "Upgrade io.kestra:kestra to version 1.3.39 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6wcq-4vx6-rx53"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-123349"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-122262",
    "cveID": "CVE-2026-122262",
    "slug": "cve-2026-122262",
    "vendor": "Java (Maven)",
    "product": "io.kestra:kestra",
    "name": "Kestra: Verbose error messages leak the internal SQL query and database schema",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "Multiple JDBC-backed list/search endpoints in Kestra's REST API accept a client-supplied sort=<field>:<direction> query parameter and pass <field> straight into a jOOQ ORDER BY clause without validating it against a whitelist of sortable columns.",
    "requiredAction": "Upgrade io.kestra:kestra to version 2.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wq8c-j948-fxjx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-122262"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-mgv8-5r6j-2gjq",
    "cveID": "GHSA-mgv8-5r6j-2gjq",
    "slug": "ghsa-mgv8-5r6j-2gjq",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "django CMS stored XSS in page deletion confirmation allows editor-to-administrator privilege escalation",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "A user with permission to change pages can store HTML in a page's URL path via the Overwrite URL field. The page delete confirmation screen renders that value without escaping, so the markup executes in the browser of any user who opens the confirmation screen for that page — typically an administrator. This allows an ordinary content editor to escalate to administrator.",
    "requiredAction": "Upgrade django-cms to version 5.0.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mgv8-5r6j-2gjq"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-110800",
    "cveID": "CVE-2026-110800",
    "slug": "cve-2026-110800",
    "vendor": "Go",
    "product": "zitadel · zitadel",
    "name": "ZITADEL: Server-Side Request Forgery (SSRF) in Organization Domain HTTP Verification",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "A Server-Side Request Forgery (SSRF) vulnerability was discovered in Zitadel affecting: - Organization Domain HTTP Verification: Verifies organization domain ownership by fetching a challenge token from an organization-controlled domain over HTTPS. Organization domain HTTP verification was not routed through the protected HTTP client introduced in GHSA-29jh-8cfq-rr8x.",
    "requiredAction": "Upgrade zitadel · zitadel to version 1.80.0-v2.20.0.20260729034627-fe935d91b87d or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-93hm-8q29-c8cr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-110800"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-110796",
    "cveID": "CVE-2026-110796",
    "slug": "cve-2026-110796",
    "vendor": "Go",
    "product": "zitadel · zitadel",
    "name": "ZITADEL: Unauthenticated account takeover via passkey enrollment on Login V1 and Login V2",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 9.3,
    "severity": "Critical",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "ZITADEL’s hosted login UIs allowed an unauthenticated attacker who knows only a victim’s login name to register an attacker-controlled passkey (or other authenticator) on the victim’s account, then complete login as that user. Enrollment was accepted on an identify-only login session/request—after the username was submitted, but before any password or other primary factor was verified.",
    "requiredAction": "Upgrade zitadel · zitadel to version 1.80.0-v2.20.0.20260729034556-6fa5c0e66275 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-45f2-5q3r-xgg6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-110796"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-110801",
    "cveID": "CVE-2026-110801",
    "slug": "cve-2026-110801",
    "vendor": "Go",
    "product": "zitadel · zitadel",
    "name": "ZITADEL: Unauthenticated Account Pre-Hijacking via Forged External Identity Provider Callback in Login V1",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-290",
    "ransomware": false,
    "description": "ZITADEL’s hosted Login V1 UI allowed an unauthenticated attacker to create a user account bound to an arbitrary external identity provider (IdP) identity without completing authentication at that IdP.",
    "requiredAction": "Upgrade zitadel · zitadel to version 1.80.0-v2.20.0.20260729035040-a17af0fe934f or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-738m-7888-jfv8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-110801"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-103934",
    "cveID": "CVE-2026-103934",
    "slug": "cve-2026-103934",
    "vendor": "npm",
    "product": "@enclave-vm/core",
    "name": "Enclave: Protection Mechanism Failure in @enclave-vm/core",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-693",
    "ransomware": false,
    "description": "Two weaknesses in the code: 1. Object property access is not sanitized properly (see c and F variable declarations) 2. Proxy access is limited by depth of 10, which can be bypassed by accessing Function.prototype.bind many times.",
    "requiredAction": "Upgrade @enclave-vm/core to version 2.15.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r2vf-x7cg-3g52"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-103934"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102287",
    "cveID": "CVE-2026-102287",
    "slug": "cve-2026-102287",
    "vendor": "Rust (Cargo)",
    "product": "apollo-router",
    "name": "Apollo Router: Stack overflow (DoS) in query planner via duplicate `@defer` labels",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "This is a denial-of-service vulnerability. It does not permit unauthorized access to data, does not allow modification of data, and does not permit code execution. When an operation contains two nested @defer inline fragments sharing an identical label value, the query planner enters unbounded recursion, resulting in a stack overflow and abnormal termination of the affected process.",
    "requiredAction": "Upgrade apollo-router to version 2.16.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gr6h-4wpf-xp52"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102287"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102285",
    "cveID": "CVE-2026-102285",
    "slug": "cve-2026-102285",
    "vendor": "Rust (Cargo)",
    "product": "apollo-router",
    "name": "Apollo Router Demand Control Vulnerable to Cost-Limit Bypass via Negative and Oversized List Sizes",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-1284",
    "ransomware": false,
    "description": "A vulnerability in Apollo Router allowed certain operations to bypass configured demand control cost limits. A client-supplied @listSize slicing argument provided as a negative value — and, separately, a configured list size exceeding the signed 32-bit integer range — could drive an operation's estimated cost negative, letting operations that should exceed a configured maximum cost pass...",
    "requiredAction": "Upgrade apollo-router to version 2.16.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m5q4-q9rr-m3vr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102285"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102286",
    "cveID": "CVE-2026-102286",
    "slug": "cve-2026-102286",
    "vendor": "Rust (Cargo)",
    "product": "apollo-router",
    "name": "Apollo Router leaks composed schema SDL in input-object variable validation errors",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-209",
    "ransomware": false,
    "description": "An unauthenticated client able to send GraphQL operations can extract internal supergraph details — subgraph names and composition/@tag metadata for any input-object type it can name — without introspection access.",
    "requiredAction": "Upgrade apollo-router to version 2.16.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8j6q-96xg-96rr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102286"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102283",
    "cveID": "CVE-2026-102283",
    "slug": "cve-2026-102283",
    "vendor": "Rust (Cargo)",
    "product": "apollo-router",
    "name": "Apollo Router information disclosure via improper validation of GraphQL values in supergraph schemas",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "Improper input validation that can result in information disclosure. Apollo Router validates a supergraph schema's structure when loading it, but not that the GraphQL values within it (such as default values) are valid for that schema.",
    "requiredAction": "Upgrade apollo-router to version 2.16.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6p7q-4gq4-4vf7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102283"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102284",
    "cveID": "CVE-2026-102284",
    "slug": "cve-2026-102284",
    "vendor": "Rust (Cargo)",
    "product": "apollo-router",
    "name": "Apollo Router forwards @inaccessible input-object fields and enum values supplied through GraphQL variables",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "Apollo Router validates GraphQL variable values during coercion against the internal supergraph schema rather than the client-facing API schema. The API schema is the supergraph schema with @inaccessible elements removed, and is the schema operation documents are validated against.",
    "requiredAction": "Upgrade apollo-router to version 2.16.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-69r6-7hv4-h9f2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102284"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85283",
    "cveID": "CVE-2026-85283",
    "slug": "cve-2026-85283",
    "vendor": "npm",
    "product": "enclave-vm",
    "name": "Enclave: Sandbox Escape - return-value sanitizer leaks host callback via Proxy .map()",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "sanitizeValue, in its array branch, calls .map() with a host callback on an untrusted return value -> the attacker Proxy's map trap reads the host callback's .constructor (host Function) to generate code, achieving RCE.",
    "requiredAction": "Upgrade enclave-vm to version 2.15.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6mpw-63xj-mghh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85283"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85282",
    "cveID": "CVE-2026-85282",
    "slug": "cve-2026-85282",
    "vendor": "npm",
    "product": "enclave-vm",
    "name": "Enclave: Sandbox Escape - callTool().then() leaks unwrapped host Promise",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "createSecureProxy recursively re-wraps values that leak through get (property-access results), but does nothing for apply (function-call results). The handler has no apply trap at all, so calling a wrapped function falls through to the default [[Call]], and the call's return value leaks out unwrapped.",
    "requiredAction": "Upgrade enclave-vm to version 2.15.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-grmc-r8vw-226r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85282"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77479",
    "cveID": "CVE-2026-77479",
    "slug": "cve-2026-77479",
    "vendor": "Pip",
    "product": "fittrackee",
    "name": "FitTrackee: Map/route privacy bypass: precise GPS coordinates of a private route exposed via the chart_data API",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "FitTrackee lets a workout owner set independent visibility for the route map (map_visibility) and the performance charts (analysis_visibility), and is explicitly designed to allow the map to be stricter than the analysis (e.g. \"share my charts publicly, but keep my route private\" — the standard way to hide a home address).",
    "requiredAction": "Upgrade fittrackee to version 1.3.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ccv3-xq4j-5gw7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77479"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77419",
    "cveID": "CVE-2026-77419",
    "slug": "cve-2026-77419",
    "vendor": "Pip",
    "product": "django-email-learning",
    "name": "django-email-learning: IDOR in CourseView allows any authenticated org member to view another organization's course",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-639",
    "ransomware": false,
    "description": "CourseView (django_email_learning/platform/views/courses.py) exposes course details at courses/<int:course_id>/ with no organization_id segment in the URL.",
    "requiredAction": "Upgrade django-email-learning to version 1.17.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6w35-hmhh-pv63"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77419"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-73859",
    "cveID": "CVE-2026-73859",
    "slug": "cve-2026-73859",
    "vendor": "Go",
    "product": "httpsign · yaronf",
    "name": "httpsign: Remote unauthenticated panic in VerifyRequest/VerifyResponse via crafted Signature-Input component parameters",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "httpsign parses the client-supplied Signature-Input header as an RFC 8941 inner list and later iterates the attacker's component list to build the signature base. Several field accessors (associatedRequest, structuredField, binarySequence, trailer, optional) perform unchecked v.(bool) type assertions on component parameters.",
    "requiredAction": "Upgrade httpsign · yaronf to version 0.5.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6wwm-chj6-h3p2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-73859"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2024-35233",
    "cveID": "CVE-2024-35233",
    "slug": "cve-2024-35233",
    "vendor": "Java (Maven)",
    "product": "org.geoserver:gs-restconfig",
    "name": "GeoServer: ImageMosaic Remote Code Execution vulnerability via file upload",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "An administrator could use the REST API to create an ImageMosaic coverage store whose location is any directory the GeoServer process can write to, and then upload a file with an arbitrary name and content to that store. Uploading a JSP file into a web application directory of the servlet container, for example the Tomcat webapps/ROOT folder, allowed it to run as code.",
    "requiredAction": "Upgrade org.geoserver:gs-restconfig to version 2.27.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hw87-7mx2-47cw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-35233"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-80092",
    "cveID": "CVE-2026-80092",
    "slug": "cve-2026-80092",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.Identity.Web",
    "name": "Microsoft.Identity.Web mishandles identity context handling for web applications",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-302",
    "ransomware": false,
    "description": "This update improves user-context isolation for ASP.NET Core and OWIN web applications that use Microsoft.Identity.Web for interactive sign-in and delegated calls to downstream APIs. Applications using the affected sign-in and downstream API flow should upgrade.",
    "requiredAction": "Upgrade Microsoft.Identity.Web to version 3.16.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-699m-v2jh-245p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-80092"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-vwcw-r26r-22cc",
    "cveID": "GHSA-vwcw-r26r-22cc",
    "slug": "ghsa-vwcw-r26r-22cc",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "Delegated django CMS administrators can take over superuser accounts",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-269",
    "ransomware": false,
    "description": "When the CMS permission system is enabled (CMS_PERMISSION = True), a staff user who has been delegated user management rights can change the password of a superuser account through the \"Users (page)\" admin, and then log in as that superuser. This converts a scoped, delegated administrator into a full site administrator.",
    "requiredAction": "Upgrade django-cms to version 5.0.10 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vwcw-r26r-22cc"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-8rrx-5c4m-whxc",
    "cveID": "GHSA-8rrx-5c4m-whxc",
    "slug": "ghsa-8rrx-5c4m-whxc",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "django-cms missing authorization exposes non-PageContent plugin content",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "The frontend-editing object endpoints render_object_preview and render_object_edit performed no object-level authorization for objects that are not PageContent.",
    "requiredAction": "Upgrade django-cms to version 5.0.11 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8rrx-5c4m-whxc"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-cx9c-3cc5-gg94",
    "cveID": "GHSA-cx9c-3cc5-gg94",
    "slug": "ghsa-cx9c-3cc5-gg94",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "django-cms privilege escalation via global page permissions",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 6,
    "severity": "Medium",
    "cwe": "CWE-266",
    "ransomware": false,
    "description": "On installations running with CMS_PERMISSION = True, a non-superuser delegate whose only elevated right is can_change_permissions can use the Page global permissions admin to grant themselves — or any other account — page rights they do not hold, including can_publish, can_delete, can_change_advanced_settings and can_move_page, site-wide.",
    "requiredAction": "Upgrade django-cms to version 5.0.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cx9c-3cc5-gg94"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-g52p-phr3-hvx9",
    "cveID": "GHSA-g52p-phr3-hvx9",
    "slug": "ghsa-g52p-phr3-hvx9",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "Django-cms page-add authorization bypass",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-639",
    "ransomware": false,
    "description": "In installations running with CMS_PERMISSION = True (delegated page-permission mode), a staff user whose page permissions are confined to one part of the page tree can create pages anywhere in the tree, including at the root level.",
    "requiredAction": "Upgrade django-cms to version 5.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g52p-phr3-hvx9"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-79vf-xh44-8cpm",
    "cveID": "GHSA-79vf-xh44-8cpm",
    "slug": "ghsa-79vf-xh44-8cpm",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "django CMS allows staff users to disclose restricted plugin content via an unscoped parent lookup",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "A staff user with permission to edit a single placeholder can read the rendered content of any plugin in the installation, including plugins on pages and in clipboards they have no permission for. The same request also creates a plugin whose parent lies outside its own placeholder, corrupting the plugin tree.",
    "requiredAction": "Upgrade django-cms to version 5.0.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-79vf-xh44-8cpm"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-ppqv-h89f-6q9p",
    "cveID": "GHSA-ppqv-h89f-6q9p",
    "slug": "ghsa-ppqv-h89f-6q9p",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "Django CMS wizard permits cross-site page creation through an unvalidated parent",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "The django CMS page-creation wizard accepts an origin page from another Django Site and can authorize creation against the current site's permissions while attaching the new page to a parent on the other site.",
    "requiredAction": "Upgrade django-cms to version 5.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ppqv-h89f-6q9p"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-976q-w6ch-6w82",
    "cveID": "GHSA-976q-w6ch-6w82",
    "slug": "ghsa-976q-w6ch-6w82",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "Django-cms Page-tree copy, duplicate and move can disclose view-restricted pages and discard their view restrictions",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-281",
    "ransomware": false,
    "description": "With CMS_PERMISSION=True, three page-tree operations relocate pages without preserving the view restrictions that protected them, and two of them authorize only the entry point of the subtree they act on. In each case content protected by per-page view restrictions can end up readable by anonymous visitors. Copy.",
    "requiredAction": "Upgrade django-cms to version 5.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-976q-w6ch-6w82"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-7fqg-chmv-c89g",
    "cveID": "GHSA-7fqg-chmv-c89g",
    "slug": "ghsa-7fqg-chmv-c89g",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "django CMS page creation can disclose cross-site or restricted page-type content",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 3.1,
    "severity": "Low",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "With CMS_PERMISSION=True, the Page type field of the add-page form accepts any page type in the database, on any site, including ones the requesting user is not allowed to view. The chosen page type's placeholders, plugins and extensions are copied into the new page, and the copy is created without the view restrictions that protected the source.",
    "requiredAction": "Upgrade django-cms to version 5.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7fqg-chmv-c89g"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-m7hp-ffpv-6jhv",
    "cveID": "GHSA-m7hp-ffpv-6jhv",
    "slug": "ghsa-m7hp-ffpv-6jhv",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "django-cms permission cache exposes other sites' page-tree metadata",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "With CMS_PERMISSION=True on a multi-site installation, the per-user page-permission cache key does not include the site, while the values it caches are computed per site. After a user's permissions have been cached for a site they legitimately work on, the same cached value is served for every other site.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m7hp-ffpv-6jhv"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-126837",
    "cveID": "CVE-2026-126837",
    "slug": "cve-2026-126837",
    "vendor": "npm",
    "product": "mongodb",
    "name": "MongoDB Node.js driver SRV validation can redirect database traffic outside the expected domain",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-180",
    "ransomware": false,
    "description": "Users of mongodb+srv:// are susceptible to a crafted SRV record (specifically its target) that would redirect their traffic through an attacker-controlled host. TLS does not mitigate this: the driver verifies the certificate against the host it was redirected to, which the attacker owns. Applications using “mongodb://” connection strings are not impacted.",
    "requiredAction": "Upgrade mongodb to version 7.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qmhq-mh7j-xr7c"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-126837"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-119179",
    "cveID": "CVE-2026-119179",
    "slug": "cve-2026-119179",
    "vendor": "npm",
    "product": "mongodb",
    "name": "MongoDB Node.js driver timeout can expose other users’ database replies",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 8.3,
    "severity": "High",
    "cwe": "CWE-226",
    "ransomware": false,
    "description": "Applications that set timeoutMS (the experimental Client-Side Operation Timeout feature) are affected. If a write uses almost all of its timeoutMS budget on a slow link to the database, the driver throws MongoOperationTimeoutError after the command was already sent, but in versions >= 6.11.0 through < 6.22.0 and >= 7.0.0 through < 7.8.0 it did not close the connection.",
    "requiredAction": "Upgrade mongodb to version 6.22.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-77w5-j825-v4qm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-119179"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-783c-g97w-mq7q",
    "cveID": "GHSA-783c-g97w-mq7q",
    "slug": "ghsa-783c-g97w-mq7q",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9 webhook flow error responses can expose sensitive data",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "> Port of upstream GHSA-fm3h-p9wm-h74h (CVE-2025-30353). d9 inherits the vulnerable code from Directus 9. Fixed in d9 by #400, released in @wbce-d9/api 12.5.11. In Directus, when a Flow with the \"_Webhook_\" trigger and the \"_Data of Last Operation_\" response body encounters a ValidationError thrown by a failed condition operation, the API response includes sensitive data.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.5.11 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-783c-g97w-mq7q"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-f35j-rhxv-rf2j",
    "cveID": "GHSA-f35j-rhxv-rf2j",
    "slug": "ghsa-f35j-rhxv-rf2j",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9 exposes query-string access tokens in raw logs",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 5.8,
    "severity": "Medium",
    "cwe": "CWE-532",
    "ransomware": false,
    "description": "An access token in the query string is not redacted and is potentially exposed in system logs which may be persisted.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.7.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f35j-rhxv-rf2j"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-qgpj-xrc4-vf62",
    "cveID": "GHSA-qgpj-xrc4-vf62",
    "slug": "ghsa-qgpj-xrc4-vf62",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9 exposes GraphQL schema metadata when introspection is disabled",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "When GRAPHQL_INTROSPECTION=false is configured, Directus correctly blocks standard GraphQL introspection queries (schema, type). However, the server_specs_graphql resolver on the /graphql/system endpoint returns an equivalent SDL representation of the schema and was not subject to the same restriction.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.7.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qgpj-xrc4-vf62"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-3j9g-mpfq-47pc",
    "cveID": "GHSA-3j9g-mpfq-47pc",
    "slug": "ghsa-3j9g-mpfq-47pc",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9 exposes sensitive hash fields in item revision history",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "Directus stores revision records (in directus_revisions) whenever items are created or updated. Due to the revision snapshot code not consistently calling the prepareDelta sanitization pipeline, sensitive fields (including user tokens, two-factor authentication secrets, external auth identifiers, auth data, stored credentials, and AI provider API keys) could be stored in plaintext within revision...",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3j9g-mpfq-47pc"
      }
    ],
    "source": "GITHUB"
  }
];
