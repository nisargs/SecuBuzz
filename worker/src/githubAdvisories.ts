export const GITHUB_ADVISORIES = [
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
  },
  {
    "cve": "CVE-2026-97388",
    "cveID": "CVE-2026-97388",
    "slug": "cve-2026-97388",
    "vendor": "Composer",
    "product": "sylius/paypal-plugin",
    "name": "Syliud PayPal Plugin: Access token leak and SSRF via unauthenticated PayPal refund webhook",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-345",
    "ransomware": false,
    "description": "An unauthenticated attacker could leak a store's PayPal OAuth 2.0 access token and use the server as an SSRF proxy. The refund webhook endpoint (POST /paypal-webhook/api/, route sylius_paypal_webhook_refund_order) did not verify that requests actually originated from PayPal.",
    "requiredAction": "Upgrade sylius/paypal-plugin to version 1.7.9 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-68x5-h4fj-7x4j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-97388"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102355",
    "cveID": "CVE-2026-102355",
    "slug": "cve-2026-102355",
    "vendor": "npm",
    "product": "@phala/dcap-qvl",
    "name": "dcap-qvl: Unauthenticated CRL handling in the JavaScript verifier allows DCAP certificate-revocation bypass",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 8.3,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "The pure-JavaScript @phala/dcap-qvl verifier does not authenticate the CRLs supplied in DCAP collateral. It decodes each CRL and scans revokedCertificates, but it never verifies the CRL signature, never validates the CRL issuer or uses the pck_crl_issuer_chain the fetcher already returns, and never enforces thisUpdate/nextUpdate. It also fails open on malformed CRLs.",
    "requiredAction": "Upgrade @phala/dcap-qvl to version 0.5.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2cjj-h43h-m6xj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102355"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-64673",
    "cveID": "CVE-2026-64673",
    "slug": "cve-2026-64673",
    "vendor": "Go",
    "product": "terragrunt · gruntwork-io",
    "name": "Terragrunt: Engine ZIP archive extraction has no size or file-count limits, enabling decompression bomb DoS",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 6,
    "severity": "Medium",
    "cwe": "CWE-409",
    "ransomware": false,
    "description": "Terragrunt's experimental IaC engine feature downloads an engine archive from the location given by the engine.source value in your Terragrunt configuration and extracts it locally. When that source is a direct URL, Terragrunt unpacks the returned ZIP archive without limiting the size of the extracted files or how many files are written to disk.",
    "requiredAction": "Upgrade terragrunt · gruntwork-io to version 1.1.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qchr-fph4-5x9f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-64673"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-67534",
    "cveID": "CVE-2026-67534",
    "slug": "cve-2026-67534",
    "vendor": "npm",
    "product": "frontmcp",
    "name": "frontmcp install writes outside ~/.frontmcp via manifest name path traversal",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 8.4,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "frontmcp install <source> reads the name and bundle fields from the fetched package's *.manifest.json and uses them to build filesystem paths with no validation. A manifest with \"name\": \"../..\" moves the install directory from ~/.frontmcp/apps/<name> to the user's home directory, and bundle then selects which file inside it gets overwritten with attacker content.",
    "requiredAction": "Upgrade frontmcp to version 1.5.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h8wf-g76c-wjwg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-67534"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-104205",
    "cveID": "CVE-2026-104205",
    "slug": "cve-2026-104205",
    "vendor": "npm",
    "product": "html-minifier-next",
    "name": "HTML Minifier Next: JSON script minification decodes `\\u003C` escapes, allowing payload breakout from `<script>`",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "JSON script content is minified by round-tripping it through JSON.parse()/JSON.stringify(). JSON.stringify() writes < and / literally, so any \\u003C escaping in the source is lost. Frameworks seem to add that escaping (Nuxt, Next.js, and JSON-LD generators) precisely so that a nested </script> inside the data cannot terminate the container, and such payloads routinely carry user-supplied content.",
    "requiredAction": "Upgrade html-minifier-next to version 7.5.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-34rq-ghfm-r98r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-104205"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-110781",
    "cveID": "CVE-2026-110781",
    "slug": "cve-2026-110781",
    "vendor": "Pip",
    "product": "esphome",
    "name": "ESPHome: XSS via malformed SSID in the captive portal",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "The captive portal lists nearby WiFi networks. The name of each network came straight from over the air beacon frames and was written into the page as HTML with no encoding, so anyone within WiFi range can broadcast a network whose name is a fragment of HTML and have it run as JavaScript in the browser of whoever opens the portal.",
    "requiredAction": "Upgrade esphome to version 2026.7.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f5mx-f697-fcp9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-110781"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137007",
    "cveID": "CVE-2026-137007",
    "slug": "cve-2026-137007",
    "vendor": "Pip",
    "product": "django-cms",
    "name": "django CMS: Paste-a-copy IDOR discloses unauthorized plugin content",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "The move_plugin admin endpoint copies an arbitrary plugin's content into a placeholder the requester controls, without checking the requester's permission on the placeholder the plugin is copied from. Any staff user can read the content of any plugin in the installation, including pages, sites and clipboards they have no access to.",
    "requiredAction": "Upgrade django-cms to version 5.0.10 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x6qc-fv74-f8r2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137007"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-82401",
    "cveID": "CVE-2026-82401",
    "slug": "cve-2026-82401",
    "vendor": "Go",
    "product": "gogs.io/gogs",
    "name": "Gogs: Arbitrary file write via git diff --output argument injection in DiffBinary",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 9.6,
    "severity": "Critical",
    "cwe": "CWE-88",
    "ransomware": false,
    "description": "The DiffBinary() function in gogs/git-module passes user-controlled branch names to git diff --full-index --binary <base> <head> without --end-of-options. An attacker who pushes a branch named --output=/path/to/target can trigger arbitrary file writes on the server by creating a pull request.",
    "requiredAction": "Upgrade gogs.io/gogs to version 0.14.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2grc-qr7q-6m36"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-82401"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-84362",
    "cveID": "CVE-2026-84362",
    "slug": "cve-2026-84362",
    "vendor": "Go",
    "product": "gogs.io/gogs",
    "name": "Gogs repository API revision argument injection exposes internal details to logs",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-88",
    "ransomware": false,
    "description": "Multiple Gogs API endpoints pass user-controlled input to git rev-parse without the --end-of-options separator. An authenticated user can inject git CLI options like --absolute-git-dir through parameters meant for commit SHAs or branch references, leaking the server's full filesystem path to the repository and other internal configuration details to the server-side error logs.",
    "requiredAction": "Upgrade gogs.io/gogs to version 0.14.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mxrh-2rxr-6mqc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-84362"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-86006",
    "cveID": "CVE-2026-86006",
    "slug": "cve-2026-86006",
    "vendor": "Java (Maven)",
    "product": "com.ctrip.framework.apollo:apollo",
    "name": "Apollo ConfigService v1 /notifications endpoint outside ClientAuthenticationFilter allows unauthenticated change-detection oracl",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-306",
    "ransomware": false,
    "description": "Apollo ConfigService's deprecated v1 notification endpoint is mapped at bare /notifications, but the ClientAuthenticationFilter (which enforces AccessKey signatures) is registered for only /configs/, /configfiles/, /notifications/v2, and /notifications/v2/*.",
    "requiredAction": "Upgrade com.ctrip.framework.apollo:apollo to version 3.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hc48-gfrw-vp96"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-86006"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102644",
    "cveID": "CVE-2026-102644",
    "slug": "cve-2026-102644",
    "vendor": "Go",
    "product": "portainer · portainer",
    "name": "Portainer: Authorization Bypass in Docker Dashboard Endpoint",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "Portainer's Docker dashboard endpoint returns aggregate statistics for a Docker environment. The route that serves it, /api/docker/{id}/dashboard, was registered without the environment-level access check that Portainer's access control model relies on, so any authenticated user — including one with no assigned access to the target environment — can retrieve its dashboard metadata.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xgxf-49p8-rqqp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102644"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-104193",
    "cveID": "CVE-2026-104193",
    "slug": "cve-2026-104193",
    "vendor": "Go",
    "product": "terragrunt · gruntwork-io",
    "name": "Terragrunt: CAS Git source `ref` values can execute local commands through `git fetch`",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-88",
    "ransomware": false,
    "description": "Terragrunt's Content Addressable Storage (CAS) path for Git sources took the ?ref= value from a module source URL and passed it to git fetch as a positional argument without first ending Git's option parsing.",
    "requiredAction": "Upgrade terragrunt · gruntwork-io to version 1.1.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mgh6-c957-m897"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-104193"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77576",
    "cveID": "CVE-2026-77576",
    "slug": "cve-2026-77576",
    "vendor": "Pip",
    "product": "pygeoapi",
    "name": "pygeoapi: SQL Injection in OGRProvider via unescaped attribute filter values and item identifiers",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "pygeoapi.provider.ogr.OGRProvider constructs OGRLayer.SetAttributeFilter() expressions by directly interpolating unescaped user input from OGC API - Features query parameters and item identifiers. For SQLite/GeoPackage and relational database data sources, this allows SQL injection into the underlying database engine.",
    "requiredAction": "Upgrade pygeoapi to version 0.23.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6x95-wq6m-qwpf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77576"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-115582",
    "cveID": "CVE-2026-115582",
    "slug": "cve-2026-115582",
    "vendor": "Go",
    "product": "imgproxy · imgproxy",
    "name": "imgproxy source-address guard permits CGNAT addresses",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "The source-address guard permits addresses in 100.64.0.0/10 because VerifySourceNetwork relies on Go's net.IP.IsPrivate(), which does not classify the RFC 6598 shared address space as private. A request for a reachable CGNAT address therefore proceeds to the TCP dial even when the private-source-address option is disabled.",
    "requiredAction": "Upgrade imgproxy · imgproxy to version 4.0.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8w7m-q6hg-mfqm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-115582"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-776f-wxg7-434f",
    "cveID": "GHSA-776f-wxg7-434f",
    "slug": "ghsa-776f-wxg7-434f",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus Vulnerable to User Enumeration via Password Reset Timing Attack",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-203",
    "ransomware": false,
    "description": "A timing-based user enumeration vulnerability exists in the password reset functionality. When an invalid reset_url parameter is provided, the response time differs by approximately 500ms between existing and non-existing users, enabling reliable user enumeration.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.7.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-776f-wxg7-434f"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-636h-q6wh-5978",
    "cveID": "GHSA-636h-q6wh-5978",
    "slug": "ghsa-636h-q6wh-5978",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus' insufficient permission checks can enable unauthenticated users to manually trigger Flows",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-285",
    "ransomware": false,
    "description": "Directus Flows with a manual trigger are not validating whether the user triggering the Flow has permissions to the items provided as payload to the Flow. Depending on what the Flow is set up to do this can lead to the Flow executing potential tasks on the attacker's behalf without authenticating.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-636h-q6wh-5978"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-3xcw-6mj4-4c25",
    "cveID": "GHSA-3xcw-6mj4-4c25",
    "slug": "ghsa-3xcw-6mj4-4c25",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus' Authenticated Users Can Extract Concealed Fields via Aggregate Queries",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "Aggregate functions (min, max) applied to fields with the conceal special type incorrectly return raw database values instead of the masked placeholder. When combined with groupBy, any authenticated user with read access to the affected collection can extract concealed field values, including static API tokens and two-factor authentication secrets from directus_users.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3xcw-6mj4-4c25"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-wc4h-jrwv-c2rx",
    "cveID": "GHSA-wc4h-jrwv-c2rx",
    "slug": "ghsa-wc4h-jrwv-c2rx",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus' conceal fields are searchable if read permissions enabled",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-201",
    "ransomware": false,
    "description": "A vulnerability allows authenticated users to search concealed/sensitive fields when they have read permissions. While actual values remain masked (****), successful matches can be detected through returned records, enabling enumeration attacks on sensitive data.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wc4h-jrwv-c2rx"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-xvm9-4w4p-2x45",
    "cveID": "GHSA-xvm9-4w4p-2x45",
    "slug": "ghsa-xvm9-4w4p-2x45",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus' exact version number is exposed by the OpenAPI Spec",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "The exact Directus version number is incorrectly being used as OpenAPI Spec version this means that it is being exposed by the /server/specs/oas endpoint without authentication.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xvm9-4w4p-2x45"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-8f7q-f7xm-6c38",
    "cveID": "GHSA-8f7q-f7xm-6c38",
    "slug": "ghsa-8f7q-f7xm-6c38",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus Has Improper Permission Handling on Deleted Fields",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 4.6,
    "severity": "Medium",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "Directus does not properly clean up field-level permissions when a field is deleted. If a new field with the same name is created later, the system automatically re-applies the old permissions, which can lead to unauthorized access.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8f7q-f7xm-6c38"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-115761",
    "cveID": "CVE-2026-115761",
    "slug": "cve-2026-115761",
    "vendor": "Go",
    "product": "terragrunt · gruntwork-io",
    "name": "Terragrunt: Provider-cache server /downloads route bypasses bearer-token auth and injects registry credentials into attacker-directed requests (confused deputy / SSRF)",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 2.8,
    "severity": "Low",
    "cwe": "CWE-306",
    "ransomware": false,
    "description": "Terragrunt's provider cache server runs a local HTTP server so that OpenTofu/Terraform can fetch providers through a shared on-disk cache. Its provider registry API routes are gated by a per-run bearer token, but in affected versions the provider download route, GET /downloads/<remote_host>/<remote_path>, was registered as a guessable unauthenticated URI.",
    "requiredAction": "Upgrade terragrunt · gruntwork-io to version 1.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hcvx-6gpv-2x44"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-115761"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-pmhq-qp9h-4gr9",
    "cveID": "GHSA-pmhq-qp9h-4gr9",
    "slug": "ghsa-pmhq-qp9h-4gr9",
    "vendor": "npm",
    "product": "@wbce-d9/utils",
    "name": "d9: Directus incorrectly handles `_in` filter",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "Directus >=9.23.0, <=v10.5.3 improperly handles _in, _nin operators. It evaluates empty arrays as valid so expressions like {\"role\": {\"_in\": $CURRENT_USER.some_field}} would evaluate to true allowing the request to pass.",
    "requiredAction": "Upgrade @wbce-d9/utils to version 10.0.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pmhq-qp9h-4gr9"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-qmqf-6vxq-c7f4",
    "cveID": "GHSA-qmqf-6vxq-c7f4",
    "slug": "ghsa-qmqf-6vxq-c7f4",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Unauthenticated open redirect via unvalidated SAML `RelayState` in the ACS endpoint",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-601",
    "ransomware": false,
    "description": "The SAML assertion consumer service (ACS) endpoint uses the attacker-supplied RelayState value as an HTTP redirect target without any validation, on both the success and the error path. The error path is reachable without a valid SAML assertion, so an unauthenticated attacker can turn POST /auth/login/<provider>/acs into an open redirect to an arbitrary external domain.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.6.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qmqf-6vxq-c7f4"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-108391",
    "cveID": "CVE-2026-108391",
    "slug": "cve-2026-108391",
    "vendor": "npm",
    "product": "@mobilenext/mobile-mcp",
    "name": "Mobile Next: HTTP server mode is reachable from the network without authentication",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-306",
    "ransomware": false,
    "description": "When mobile-mcp was started in SSE mode (--port), the Express server bound to all network interfaces (0.0.0.0) with no authentication or access controls. Any machine on the same network could connect and invoke every MCP tool, including installing apps, taking screenshots, typing arbitrary text and opening URLs on any attached mobile device.",
    "requiredAction": "Upgrade @mobilenext/mobile-mcp to version 0.0.51 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7fcv-4hr6-54fw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-108391"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-xhgj-x4mj-6c93",
    "cveID": "GHSA-xhgj-x4mj-6c93",
    "slug": "ghsa-xhgj-x4mj-6c93",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9 SSRF via file import: default deny list does not cover private/IPv6 ranges; redirects are unbounded and not re-validated per hop",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "The URL import feature validates the target IP against a deny list before fetching. The DNS-rebinding vector (CVE-2023-26492) is mitigated because the actual connected socket IP is re-checked. However the default deny list only contains 0.0.0.0 and 169.254.169.254, so RFC1918, CGNAT and IPv6 ranges are reachable out of the box, there is no allowlist, and no redirect limit is configured.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.6.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xhgj-x4mj-6c93"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-f42p-ffpq-jh5c",
    "cveID": "GHSA-f42p-ffpq-jh5c",
    "slug": "ghsa-f42p-ffpq-jh5c",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: `isRedirectAllowedOnLogin` bypass caused when backslash-prefixed targets are treated as relative; port is ignored in the PUBLIC_URL check",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-601",
    "ransomware": false,
    "description": "The central login redirect validator only rejects targets starting with //. Targets using a backslash (/\\evil.example, \\/evil.example) are neither parseable as a URL nor start with //, so they are accepted as relative. Browsers normalize backslashes to slashes for special schemes, turning such a Location into a protocol-relative authority, i.e. an open redirect.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.5.11 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f42p-ffpq-jh5c"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-qvr7-q37g-v896",
    "cveID": "GHSA-qvr7-q37g-v896",
    "slug": "ghsa-qvr7-q37g-v896",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Directus Has a Missing Cross-Origin Opener Policy",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-346",
    "ransomware": false,
    "description": "Directus's Single Sign-On (SSO) login pages lacked a Cross-Origin-Opener-Policy (COOP) HTTP response header. Without this header, a malicious cross-origin window that opens the Directus login page retains the ability to access and manipulate the window object of that page.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.5.11 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qvr7-q37g-v896"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145478",
    "cveID": "CVE-2026-145478",
    "slug": "cve-2026-145478",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: OpenID login's arbitrary query parameters override `redirect_uri`, `state`, `nonce` and `code_challenge`",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-352",
    "ransomware": false,
    "description": "The OpenID login handler forwards every request query parameter (except prompt and redirect) into the authorization URL, and merges them after the security parameters. An attacker-supplied redirect_uri therefore overrides the server-set one. Depending on the identity provider's redirect-URI validation, this can lead to authorization code theft and account takeover.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.5.10 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qchf-7rv9-8wmm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145478"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-2mh4-2jfx-3h7r",
    "cveID": "GHSA-2mh4-2jfx-3h7r",
    "slug": "ghsa-2mh4-2jfx-3h7r",
    "vendor": "npm",
    "product": "@wbce-d9/api",
    "name": "d9: Response cache key omits role and share scope; anonymous, share and public-role requests can share cached responses",
    "dateAdded": "2026-12-08",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-524",
    "ransomware": false,
    "description": "The response cache key is derived only from version, user, path and query. Share-token requests leave user as null, so anonymous requests, share-session requests and all public-role requests collapse onto the same cache key. With caching enabled, a response generated for one context can be served to another, disclosing data across trust boundaries.",
    "requiredAction": "Upgrade @wbce-d9/api to version 12.5.9 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2mh4-2jfx-3h7r"
      }
    ],
    "source": "GITHUB"
  },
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
  }
];
