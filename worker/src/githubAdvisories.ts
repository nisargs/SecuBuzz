export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-142649",
    "cveID": "CVE-2026-142649",
    "slug": "cve-2026-142649",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: `in` / `Rule::in` validation rule bypass via loose comparison",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-697",
    "ransomware": false,
    "description": "The in validation rule (and Rule::in, and not_in via the same code) compares the scalar input to the allowlist with a non-strict in_array(). PHP 8 then compares numeric strings numerically, so many values that are not literally in the list pass validation — including whitespace-padded, leading-zero, signed, and scientific-notation forms, and an embedded newline.",
    "requiredAction": "Upgrade laravel/framework to version 12.67.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h2hg-mfj4-rg7q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142649"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142643",
    "cveID": "CVE-2026-142643",
    "slug": "cve-2026-142643",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Validation exists rule can be bypassed with integer or boolean input on MySQL/MariaDB",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-843",
    "ransomware": false,
    "description": "The exists and unique validation rules passed integer and boolean values from the request unchanged to the database query. On MySQL and MariaDB, comparing a string column with an integer casts the column to a number. As a result, JSON input such as 0, false or [0] could satisfy a rule like required|exists:invites,code on a non-numeric string column without a valid value.",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wwq3-m3j5-wv66"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142643"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142624",
    "cveID": "CVE-2026-142624",
    "slug": "cve-2026-142624",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": " Laravel: Nested sometimes validation rules skipped when value is __missing__",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "When an attribute is nested or uses a wildcard (for example profile.age or items.*.quantity) and is validated with the sometimes rule, submitting the literal string missing as its value causes the attribute to be treated as absent. All of its rules are skipped, the request passes validation, and the unvalidated value is returned by validated().",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f3ph-5p6j-34xr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142624"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142623",
    "cveID": "CVE-2026-142623",
    "slug": "cve-2026-142623",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Unbounded $ref chain resolution in Illuminate\\JsonSchema\\Deserializer allows denial of service",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Illuminate\\JsonSchema\\Deserializer resolved chained local $ref pointers recursively without limiting the depth of the chain. Applications that pass attacker-influenced JSON Schema data to JsonSchema::fromArray() or Deserializer::deserialize() could be sent a crafted schema containing a long linear chain of $ref references.",
    "requiredAction": "Upgrade laravel/framework to version 12.73.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cgwv-q695-mj8g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142623"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142642",
    "cveID": "CVE-2026-142642",
    "slug": "cve-2026-142642",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: XSS via unescaped Stringable values in Blade component attribute bag",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-83",
    "ransomware": false,
    "description": "Blade component attribute bags did not HTML-escape non-Htmlable object values, such as Illuminate\\Support\\Stringable, passed to ComponentAttributeBag::merge() or prepends().",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hv67-wfqj-w9xv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142642"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142641",
    "cveID": "CVE-2026-142641",
    "slug": "cve-2026-142641",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: File validation bypass via empty input field colliding with an upload in Request::all()",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-235",
    "ransomware": false,
    "description": "In Laravel 13.x, Request::all() let a text input with the same name as an uploaded file take precedence over the file. If an attacker submitted an empty value alongside the file, request validation (including FormRequest validation) saw the empty value instead of the upload. Rules such as nullable, image, mimes and max were then skipped.",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hxc4-wvjf-r59p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142641"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142638",
    "cveID": "CVE-2026-142638",
    "slug": "cve-2026-142638",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Unescaped bound attributes on Blade dynamic components that resolve to class-based components",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 4.2,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Blade's <x-dynamic-component> did not HTML-escape bound attributes (:attr=\"$value\") when the target resolved to a class-based component. If user-controlled data was bound to an attribute that is not a constructor parameter and the component outputs {{ $attributes }}, the value could break out of the HTML attribute and lead to cross-site scripting (XSS).",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9966-43cq-4mpr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142638"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142648",
    "cveID": "CVE-2026-142648",
    "slug": "cve-2026-142648",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Storage Signed URL Mode Confusion",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 4.9,
    "severity": "Medium",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "A temporary signed read URL for a private local-storage object can be replayed as a PUT upload to the same URL path. The route signature authenticates only the URL and query string, while the read/write mode is determined later from request input. This vulnerability allows overwrite of files using a read-only temporary signed URL. Patched in #61145",
    "requiredAction": "Upgrade laravel/framework to version 13.26.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gvpq-g4gw-8p4x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142648"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142625",
    "cveID": "CVE-2026-142625",
    "slug": "cve-2026-142625",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Denial of service in email validation via oversized Unicode domains",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Applications using the default Laravel email validation rule on untrusted input can be exposed to excessive CPU and memory consumption when validating oversized email addresses with specially crafted non-ASCII domains. The reported attack triggers expensive Unicode normalization during native IDN conversion when the PHP intl extension is enabled.",
    "requiredAction": "Upgrade laravel/framework to version 12.72.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cvfq-f547-rv2g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142625"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142650",
    "cveID": "CVE-2026-142650",
    "slug": "cve-2026-142650",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: SQL Injection in Laravel PostgreSQL Query Grammar",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "Laravel's PostgreSQL Query Grammar does not escape embedded single quotes in JSON path attributes when compiling non-raw Query Builder APIs. A user-influenced JSON path / identifier segment can break out of the single-quoted SQL string literal context used by PostgreSQL JSON operators.",
    "requiredAction": "Upgrade laravel/framework to version 13.24.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hmj2-jgmw-v4m4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142650"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142635",
    "cveID": "CVE-2026-142635",
    "slug": "cve-2026-142635",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: IP Spoofing via Host Header in TrustProxies Middleware Forge/Vapor Auto-Detection",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-346",
    "ransomware": false,
    "description": "On applications with no trusted proxies configured, Laravel could treat a request as coming through a trusted Forge or Vapor proxy based on a header the visitor controls. An attacker could use this to fake their IP address and make an insecure request look like HTTPS. This can let an attacker get around IP-based rate limits, such as login throttling, and IP allowlists.",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-559m-v249-7qw2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142635"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142626",
    "cveID": "CVE-2026-142626",
    "slug": "cve-2026-142626",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Markdown secured encoding bypassed when Blade views are cached",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 3.1,
    "severity": "Low",
    "cwe": "CWE-116",
    "ransomware": false,
    "description": "Applications that enable Markdown::withSecuredEncoding() to escape user-controlled data in Markdown mail and mail notifications may not get that protection when views have been precompiled with php artisan view:cache or php artisan optimize. The cached view, compiled with the default echo format, is reused when mail views are rendered, so the secured encoder never runs.",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5xc4-gpwg-p8wq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142626"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142634",
    "cveID": "CVE-2026-142634",
    "slug": "cve-2026-142634",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Eloquent mass-assignment guard bypass via attribute-name normalization mismatch",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-915",
    "ransomware": false,
    "description": "Eloquent's $guarded protection can be bypassed with an alternate spelling of a guarded attribute name, such as a hyphen or whitespace variant of is_admin. The guard check compared the raw key, while set-mutator resolution normalized it with Str::studly() or Str::camel().",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6pxv-c29g-cc5h"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142634"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142636",
    "cveID": "CVE-2026-142636",
    "slug": "cve-2026-142636",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Sanctum guard can resolve the lowest-ID user when evaluated inside an eager-loaded Eloquent relation definition",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 6.8,
    "severity": "Medium",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "When an authenticated user is first resolved while Eloquent is initializing an eager-loaded relation, Eloquent's relation constraints are temporarily disabled. A lazy key-constrained lookup made during that window, such as Sanctum's token owner lookup, runs without its key restriction. The guard can then return the lowest-ID user (often an administrator) instead of the token's owner.",
    "requiredAction": "Upgrade laravel/framework to version 12.73.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vfxr-r8f8-gfmp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142636"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140391",
    "cveID": "CVE-2026-140391",
    "slug": "cve-2026-140391",
    "vendor": "npm",
    "product": "dompurify",
    "name": "DOMPurify: SAFE_FOR_TEMPLATES bypass: template expressions reassemble when sanitized output is reparsed (nested <form> and orphaned end tags)",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "With SAFE_FOR_TEMPLATES: true, DOMPurify 3.4.17 returns strings that contain no {{ or }}, but which turn into a live {{…}} expression as soon as the string is assigned to innerHTML. A template engine that then compiles that DOM (verified with Vue 3 in-DOM templates and AngularJS 1.8.3) evaluates the attacker's expression, giving arbitrary JavaScript execution.",
    "requiredAction": "Upgrade dompurify to version 3.4.18 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qm7q-q8h9-jg8q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140391"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142645",
    "cveID": "CVE-2026-142645",
    "slug": "cve-2026-142645",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Temporary signed URL expiration bypass",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-613",
    "ransomware": false,
    "description": "When PHP's max_input_vars limit causes the expires query parameter to be dropped from the parsed query, Laravel's signed URL validation can still verify the signature against the raw query string. signatureHasNotExpired() then treats the URL as non-expiring, so an expired temporary signed URL may be accepted.",
    "requiredAction": "Upgrade laravel/framework to version 12.72.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v5ch-g375-82r6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142645"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142647",
    "cveID": "CVE-2026-142647",
    "slug": "cve-2026-142647",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Temporary signed URL expiration bypass via unencoded numeric-keyed route parameters",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-613",
    "ransomware": false,
    "description": "When an application passes attacker-influenced, numeric-keyed parameters (for example a request's query array) to temporarySignedRoute() or signedRoute(), and those parameters do not fill a route placeholder, Laravel appended their values to the query string without URL encoding. An attacker can use this to add a second expires field to the signed URL.",
    "requiredAction": "Upgrade laravel/framework to version 12.72.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6rv8-qj5v-p8ch"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142647"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142652",
    "cveID": "CVE-2026-142652",
    "slug": "cve-2026-142652",
    "vendor": "Pip",
    "product": "agenta",
    "name": "Agenta: SQL injection in tracing full-text content filter",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "The full-text content filter used by the span query endpoint (POST /api/spans/query) inserted the user-supplied search term into the SQL query without parameter binding or escaping. A single quote in the search term ends the SQL string literal, and the rest of the term runs as SQL. Any authenticated user who can view spans in their own project can send this filter.",
    "requiredAction": "Upgrade agenta to version 0.122.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-96p7-33vc-xgf2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142652"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142651",
    "cveID": "CVE-2026-142651",
    "slug": "cve-2026-142651",
    "vendor": "Go",
    "product": "whodb (core) · clidey",
    "name": "WhoDB: Unauthenticated host file read through forged profile trust",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-73",
    "ransomware": false,
    "description": "WhoDB accepted a client-controlled IsProfile flag from legacy Bearer and Token cookie credentials. Setting this flag to true allowed an unauthenticated requester to pass arbitrary advanced MySQL connection options, including allowAllFiles=true, to go-sql-driver/mysql.",
    "requiredAction": "Upgrade whodb (core) · clidey to version 0.0.0-20260929145727-cf6828f1a57f or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2mwr-p8j5-rm33"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142651"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-88991",
    "cveID": "CVE-2026-88991",
    "slug": "cve-2026-88991",
    "vendor": "Composer",
    "product": "silverstripe/userforms",
    "name": "silverstripe/userforms allows server-side template injection in email subjects",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-1336",
    "ransomware": false,
    "description": "The email subject of a user-defined form email recipient was rendered as a template when the form was submitted. A CMS author who can edit user defined forms could use template code in this field to run code on the server. This vulnerability has no commit of its own to resolve it. Instead, the fix for SS-2026-001 also fixes it. Jack Wallace from Bastion Security",
    "requiredAction": "Upgrade silverstripe/userforms to version 6.4.10 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8f3c-h6mw-83ch"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-88991"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-88990",
    "cveID": "CVE-2026-88990",
    "slug": "cve-2026-88990",
    "vendor": "Composer",
    "product": "symbiote/silverstripe-advancedworkflow",
    "name": "symbiote/silverstripe-advancedworkflow allows server-side code execution through Notify Users email templates",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-1336",
    "ransomware": false,
    "description": "The email template of an advanced workflow \"Notify Users\" action was rendered as a template when the action ran. A CMS user who can edit workflow definitions could use template code in this field to run code on the server. This vulnerability has no commit of its own to resolve it. Instead, the fix for SS-2026-002 also fixes it. Jack Wallace from Bastion Security",
    "requiredAction": "Upgrade symbiote/silverstripe-advancedworkflow to version 6.4.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-32cf-mp5x-gv7j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-88990"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-65840",
    "cveID": "CVE-2026-65840",
    "slug": "cve-2026-65840",
    "vendor": "Go",
    "product": "fider · getfider",
    "name": "Fider: Multi-tenant verification-key bypass enables cross-tenant account takeover",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 9.6,
    "severity": "Critical",
    "cwe": "CWE-639",
    "ransomware": false,
    "description": "In multi-tenant mode (HOST_MODE=multi), an attacker can use an email verification key issued by Tenant A to authenticate as the same email address on Tenant B. This completely bypasses tenant isolation and allows unauthorized account takeover across tenants. Single-host deployments (HOST_MODE=single, the default) are NOT affected.",
    "requiredAction": "Upgrade fider · getfider to version 0.36.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vxjw-gv4f-vq58"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-65840"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140000",
    "cveID": "CVE-2026-140000",
    "slug": "cve-2026-140000",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Memory exhaustion triggered by small fragment frames holding long-lived references to TCP reads",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "With the default configuration options, an unauthenticated remote client is able to force the server to retain large Buffer objects in memory far longer than necessary, by sending it a series of small fragment frames embedded in larger chunks of TCP input. This can cause substantial memory inflation and lead to the server running out of memory and crashing.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j7r2-xppq-m353"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140000"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141556",
    "cveID": "CVE-2026-141556",
    "slug": "cve-2026-141556",
    "vendor": "Pip",
    "product": "lxml-html-clean",
    "name": "lxml_html_clean: Cleaner(safe_attrs_only=False) keeps javascript: in iframe srcdoc and SVG animation values",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "When safe_attrs_only=False, the Cleaner still tries to remove JavaScript (javascript=True is the default): it deletes on* attributes (lxml_html_clean/clean.py:381-389 in 0.4.6) and blanks javascript: URLs through doc.rewrite_links(self._remove_javascript_link) (clean.py:390).",
    "requiredAction": "Upgrade lxml-html-clean to version 0.4.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5gvf-7wqf-r4cv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141556"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141555",
    "cveID": "CVE-2026-141555",
    "slug": "cve-2026-141555",
    "vendor": "Pip",
    "product": "lxml-html-clean",
    "name": "lxml_html_clean: Cleaner(comments=False) keeps a comment that closes <noscript> in the browser, which allows XSS",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "With comments=False, the Cleaner removes only IE conditional comments (lxml_html_clean/clean.py:363-366, kill_conditional_comments at 599-607) and keeps every other comment (421-422, 511-513). libxml2 parses the content of <noscript> as markup, so <!--</noscript> --> is a single comment node and is returned unchanged.",
    "requiredAction": "Upgrade lxml-html-clean to version 0.4.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vfhw-gfwp-vxfj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141555"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-14534",
    "cveID": "CVE-2026-14534",
    "slug": "cve-2026-14534",
    "vendor": "Pip",
    "product": "fickling",
    "name": "Fickling safety checks can miss dangerous standard-library imports",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.4,
    "severity": "High",
    "cwe": "CWE-184",
    "ransomware": false,
    "description": "The fix adds _posixsubprocess, site and atexit to the blocklist ( _posixsubprocess, site, and atexit are missing from UNSAFE_IMPORTS in fickle.py. This shares the same root cause as CVE-2026-22607 and GHSA-5cxw-w2xg-2m8h. _posixsubprocess.fork_exec: C-level process spawner. check_safety() returns LIKELY_SAFE with 0 findings on 0.1.10.",
    "requiredAction": "Upgrade fickling to version 0.1.11 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m6fh-58r7-x697"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-14534"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141553",
    "cveID": "CVE-2026-141553",
    "slug": "cve-2026-141553",
    "vendor": "Pip",
    "product": "termux-sync",
    "name": "termux-sync: Restore extracts archive members outside the backed-up directory because the extraction jail is the parent of each backup root",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.5,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "termux-sync restore extracts each archive into the parent of the directory that archive is supposed to hold. The containment check then compares members against that wider directory, so an archive declared as usr_etc or usr_lib can write anywhere under $PREFIX, including $PREFIX/bin. This is a residual gap in the fix for GHSA-259w-wmqg-fp76 / CVE-2026-86046.",
    "requiredAction": "Upgrade termux-sync to version 1.3.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x9x8-xcv7-5x5g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141553"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141546",
    "cveID": "CVE-2026-141546",
    "slug": "cve-2026-141546",
    "vendor": "Pip",
    "product": "kicad-mcp-pro",
    "name": "KiCad MCP Pro: Variant export tools write outside KICAD_MCP_WORKSPACE_ROOT via unvalidated variant and output_name arguments",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "The three variant export tools build their output path by joining an unvalidated tool argument onto the output directory, so the write lands wherever that argument points. KICAD_MCP_WORKSPACE_ROOT does not contain it. Both variant and output_name work.",
    "requiredAction": "Upgrade kicad-mcp-pro to version 4.20.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wfmg-598x-58c5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141546"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-135390",
    "cveID": "CVE-2026-135390",
    "slug": "cve-2026-135390",
    "vendor": "Go",
    "product": "dtls (v2) · pion",
    "name": "Pion DTLS: Client authentication bypass when client and server connections share a session store",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "Pion DTLS does not distinguish sessions created by a client from sessions created by a server. When an application shares a SessionStore between its outbound connections and its listener, a malicious server previously contacted by the application can reuse the outbound session to bypass the listener's authentication requirements. This doesn't affect webrtc users.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cqhp-ggp7-58qj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135390"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-135389",
    "cveID": "CVE-2026-135389",
    "slug": "cve-2026-135389",
    "vendor": "Go",
    "product": "dtls (v2) · pion",
    "name": "Pion DTLS: Client authentication bypass through premature DTLS 1.2 session caching",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "Pion DTLS saves resumable sessions before the original handshake has completed client authentication. An unauthenticated attacker can create an unfinished session and then resume it to bypass required client-certificate authentication. This doesn't affect webrtc users. Discovered by Anthropic's OSS Scanner ANT-2026-8ECSI13S",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hhpj-h56m-9f2p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135389"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-92542",
    "cveID": "CVE-2026-92542",
    "slug": "cve-2026-92542",
    "vendor": "Go",
    "product": "moby (v2) · moby",
    "name": "Moby allows unprivileged local users to inject frames into encrypted Swarm overlay networks",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-290",
    "ransomware": false,
    "description": "The firewall rules which mark VXLAN datagrams for encryption indiscriminately match both authentic VXLAN datagrams sent from the kernel and forged datagrams sent by user processes.",
    "requiredAction": "Upgrade moby (v2) · moby to version 2.0.0-beta.25 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6m9p-4h64-m6vh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-92542"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-q5pw-pp6j-mvfc",
    "cveID": "GHSA-q5pw-pp6j-mvfc",
    "slug": "ghsa-q5pw-pp6j-mvfc",
    "vendor": "Actions",
    "product": "Samsung/CredSweeper",
    "name": "CredSweeper GitHub Action argument injection allows arbitrary command execution via --log_config",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-15",
    "ransomware": false,
    "description": "The CredSweeper GitHub Action passes user-controlled inputs into the CredSweeper CLI as raw arguments. An attacker who can influence those action inputs can inject --log_config <malicious.yml>, which makes CredSweeper load attacker-chosen logging configuration and pass it into Python's logging.config.dictConfig(...).",
    "requiredAction": "Upgrade Samsung/CredSweeper to version 1.17.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q5pw-pp6j-mvfc"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-10055",
    "cveID": "CVE-2026-10055",
    "slug": "cve-2026-10055",
    "vendor": "npm",
    "product": "@theia/core",
    "name": "Eclipse Theia: SSRF and internal response disclosure via request-service RPC",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.5,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "A client that can reach the standard browser-facing /services messaging endpoint can invoke the /services/request-service RPC with an attacker-controlled URL. The Theia backend performs the HTTP request server-side via BackendRequestFacade (packages/core/src/node/request/backend-request-facade.ts) and returns the full response body, base64-encoded via RequestContext.compress, back to the caller.",
    "requiredAction": "Upgrade @theia/core to version 1.73.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2m57-xxmh-v696"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-10055"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-10054",
    "cveID": "CVE-2026-10054",
    "slug": "cve-2026-10054",
    "vendor": "npm",
    "product": "@theia/core",
    "name": "Theia WebSocket Origin Validation Bypass Enables Terminal Command Execution",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-306",
    "ransomware": false,
    "description": "The Theia browser backend exposes privileged terminal RPC services over WebSocket (/services/shell-terminal, /services/terminals/:id) without service-level authentication or authorization. WebSocket origin validation in @theia/core is fail-open: connections are accepted when the Origin header is missing or when no THEIA_HOSTS allowlist is configured (the default).",
    "requiredAction": "Upgrade @theia/core to version 1.73.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-78g8-vm3p-97c6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-10054"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77132",
    "cveID": "CVE-2026-77132",
    "slug": "cve-2026-77132",
    "vendor": "Composer",
    "product": "typo3/cms-backend",
    "name": "TYPO3 CMS backend exposes restricted page information through the localization wizard",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "It has been discovered that several AJAX routes used for the backend localization wizard failed to perform authorization checks. This allowed authenticated, low-privileged backend users to access information about records and content elements that fall outside of their permitted range. Exploiting this vulnerability requires a low-privileged backend user account.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x5pg-547h-6r2p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77132"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69180",
    "cveID": "CVE-2026-69180",
    "slug": "cve-2026-69180",
    "vendor": "Composer",
    "product": "tastyigniter/ti-ext-payregister",
    "name": "TastyIgniter: Forged Webhook Payload Leads to Order Fraud Without Payment",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-345",
    "ransomware": false,
    "description": "| Field | Details | |---|---| | Package | tastyigniter/ti-ext-payregister | | Affected File | src/Payments/Stripe.php — getWebhookPayload() (lines 741–754) | | Affected Versions | All current versions (tested on v4.2.1) | | CWE | CWE-345 — Insufficient Verification of Data Authenticity | | Reported | 2026-04-20 | ---",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v7c9-gjc9-fv7g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69180"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-14535",
    "cveID": "CVE-2026-14535",
    "slug": "cve-2026-14535",
    "vendor": "Pip",
    "product": "fickling",
    "name": "Fickling MLAllowlist analysis can miss non-allowlisted imports",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.4,
    "severity": "High",
    "cwe": "CWE-1023",
    "ransomware": false,
    "description": "The issue was confirmed and resolved in Users are affected when running the MLAllowlist analysis pass _after_ another pass within the same analysis context, in which case it would fail to flag non-allowlisted imports. This fix makes MLAllowlist functional again, and opt-in as originally intended, after upgrading to fix.",
    "requiredAction": "Upgrade fickling to version 0.1.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cffv-grgg-g429"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-14535"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142608",
    "cveID": "CVE-2026-142608",
    "slug": "cve-2026-142608",
    "vendor": "npm",
    "product": "mongoose",
    "name": "Mongoose: Plain objects with a forged _bsontype bypass ObjectId and String casting, leaking and replaying data from other command",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 0,
    "severity": "Low",
    "cwe": "CWE-843",
    "ransomware": false,
    "description": "From 6.3.5-6.13.12, Mongoose 6 decides whether a value is a BSON type by checking only its _bsontype property. A plain object such as {\"_bsontype\":\"ObjectID\",\"id\":\"\"} therefore passes the ObjectId cast. bson 4.x then writes no id bytes but still advances 12 bytes in its serialization buffer, so the value sent to MongoDB is whatever the previous command left at that offset.",
    "requiredAction": "Upgrade mongoose to version 6.13.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rxm2-55pg-68q6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142608"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142611",
    "cveID": "CVE-2026-142611",
    "slug": "cve-2026-142611",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Empty array key validation bypass",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-186",
    "ransomware": false,
    "description": "When validated input contains an array element whose key is an empty string, such as {\"items\": {\"\": {\"name\": \"...\"}}} in a JSON request, the rules attached to items. are never applied to that element.",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cq3g-fj94-c8p3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142611"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142612",
    "cveID": "CVE-2026-142612",
    "slug": "cve-2026-142612",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Denial of service via crafted JSON request body",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "A specially crafted JSON request of ordinary size can make a Laravel application use far too much CPU and memory while it handles the request. An unauthenticated attacker can send a small number of these requests at once to use up every PHP worker and take the application offline.",
    "requiredAction": "Upgrade laravel/framework to version 13.38.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8h64-cpq2-9h2g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142612"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142594",
    "cveID": "CVE-2026-142594",
    "slug": "cve-2026-142594",
    "vendor": "RubyGems",
    "product": "rack",
    "name": "Rack: `Rack::Multipart` extracts the boundary by substring match rather than parameter parsing, allowing parser differentials and WAF bypass",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "Rack::Multipart::Parser.parse_boundary locates the multipart boundary by matching boundary= anywhere in the Content-Type header with a regular expression, rather than parsing the header's parameters. The matched value is also cut at the first \", ;, or , even inside a quoted-string, and surrounding whitespace is kept.",
    "requiredAction": "Upgrade rack to version 2.2.26 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r243-pfwh-7rpx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142594"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141554",
    "cveID": "CVE-2026-141554",
    "slug": "cve-2026-141554",
    "vendor": "Pip",
    "product": "ag2",
    "name": "AG2 SandboxShellTool: files hidden with `ignore` are still readable through recursive `grep` / `diff` in readonly mode",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 3.1,
    "severity": "Low",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "SandboxShellTool(ignore=[...]) refuses a command when a path written in the command matches an ignore pattern. It does not look at files a program finds by itself. readonly=True allows grep and diff, and with -r they open every file under a directory, so grep -r KEY . prints the contents of .env, .key and secrets/ while cat .env is refused. The docs cover part of this.",
    "requiredAction": "Upgrade ag2 to version 1.3.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xhqj-2fcc-8vf7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141554"
      }
    ],
    "source": "GITHUB"
  },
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
  }
];
