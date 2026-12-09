export const GITHUB_ADVISORIES = [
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
  }
];
