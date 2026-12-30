export const GITHUB_ADVISORIES = [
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
  }
];
