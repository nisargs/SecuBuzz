export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-137197",
    "cveID": "CVE-2026-137197",
    "slug": "cve-2026-137197",
    "vendor": "npm",
    "product": "cross-spawn",
    "name": "cross-spawn: Command injection on Windows when the command is not a plain program name or path",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "On Windows, cross-spawn runs commands that aren't executables, such as batch files (.bat and .cmd), through cmd.exe, and escapes their arguments for it. Batch files need a stricter escaping, because cmd.exe parses their arguments a second time. 7.1.0 and 6.0.7 fixed that escaping (GHSA-ghv9-86vm-4v8m), but it only applies when cross-spawn detects that the command is a batch file.",
    "requiredAction": "Upgrade cross-spawn to version 7.1.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w3gc-668g-rf8f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137197"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137198",
    "cveID": "CVE-2026-137198",
    "slug": "cve-2026-137198",
    "vendor": "npm",
    "product": "cross-spawn",
    "name": "cross-spawn: Argument injection on Windows via backslashes before a double quote",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 8.3,
    "severity": "High",
    "cwe": "CWE-88",
    "ransomware": false,
    "description": "On Windows, when cross-spawn runs a command through cmd.exe, it quotes each argument and doubles the backslashes that precede a double quote or the end of the argument, so that they aren't taken as escaping the quote.",
    "requiredAction": "Upgrade cross-spawn to version 7.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m6qr-m48x-3xhh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137198"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142610",
    "cveID": "CVE-2026-142610",
    "slug": "cve-2026-142610",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Numeric validation can exhaust resources via extreme exponent input",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "The multiple_of validation rule, and the gt, gte, lt and lte rules when they compare against another numeric field, expand numeric input using arbitrary-precision arithmetic without bounding its exponent. A request containing a very small or very large exponent value, such as one in scientific notation, can cause excessive memory and CPU use and may exhaust PHP's memory limit.",
    "requiredAction": "Upgrade laravel/framework to version 12.74.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c25c-x5r7-2v5m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142610"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142595",
    "cveID": "CVE-2026-142595",
    "slug": "cve-2026-142595",
    "vendor": "npm",
    "product": "mongoose",
    "name": "Mongoose: `sanitizeFilter` bypass via MongoDB internal top-level query operators such as `$_internalSchemaXor`",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-943",
    "ransomware": false,
    "description": "Mongoose's sanitizeFilter option is meant to block query selector injection. Before this fix, it only refused four top-level operators by name: $jsonSchema, $where, $expr and $text. Any other top-level $ operator was passed to MongoDB unchanged.",
    "requiredAction": "Upgrade mongoose to version 6.13.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-25v4-hrwm-qj9f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142595"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142596",
    "cveID": "CVE-2026-142596",
    "slug": "cve-2026-142596",
    "vendor": "npm",
    "product": "mongoose",
    "name": "Mongoose: sanitizeProjection can be bypassed to include fields deselected with `select: false`",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "Since Mongoose 8.5.0, the sanitizeProjection option prevents untrusted projections from including fields that the schema deselects with select: false, like password hashes and reset tokens. Several projection forms got around that check, so a user-controlled projection could still return select: false fields even with sanitizeProjection enabled.",
    "requiredAction": "Upgrade mongoose to version 8.24.10 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xfcm-rmv3-crmq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142596"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144292",
    "cveID": "CVE-2026-144292",
    "slug": "cve-2026-144292",
    "vendor": "npm",
    "product": "dompurify",
    "name": "DOMPurify SAFE_FOR_TEMPLATES bypass: nested <form> makes a template expression reassemble when sanitized output is reparsed",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.6,
    "severity": "High",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "With SAFE_FOR_TEMPLATES: true, DOMPurify 3.4.18 returns a string that contains no {{ or }}, yet becomes a live {{…}} expression as soon as it is assigned to innerHTML. A template engine that compiles that DOM (verified with Vue 3 in-DOM templates and AngularJS 1.8.3) evaluates the attacker's expression, giving arbitrary JavaScript execution.",
    "requiredAction": "Upgrade dompurify to version 3.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hrxw-jjj6-2g2j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144292"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142592",
    "cveID": "CVE-2026-142592",
    "slug": "cve-2026-142592",
    "vendor": "RubyGems",
    "product": "rack",
    "name": "Rack: Multipart parser searches the load path for every unknown part `charset`, allowing denial of service via CPU exhaustion",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Rack::Multipart::Parser#tag_multipart_encoding calls Encoding.find once for every charset parameter in the Content-Type header of a multipart part. When the name is not a known encoding, Ruby's Encoding.find attempts to load an encoding library of that name, which searches every directory on $LOAD_PATH before failing.",
    "requiredAction": "Upgrade rack to version 3.1.24 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-58mf-c3jj-277p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142592"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142591",
    "cveID": "CVE-2026-142591",
    "slug": "cve-2026-142591",
    "vendor": "RubyGems",
    "product": "rack",
    "name": "Rack: `Rack::QueryParser` separator pattern allocates ~48 bytes per space after `&`, allowing denial of service via memory amplification",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Rack::QueryParser splits query strings and application/x-www-form-urlencoded bodies on the regular expression /& */n, which also consumes spaces following each &.",
    "requiredAction": "Upgrade rack to version 2.2.26 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f7cc-57h7-qrcg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142591"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-xj2x-f8qw-37mr",
    "cveID": "GHSA-xj2x-f8qw-37mr",
    "slug": "ghsa-xj2x-f8qw-37mr",
    "vendor": "Rust (Cargo)",
    "product": "bcrypt",
    "name": "bcrypt: Non-ASCII hash input can cause verification panic",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "bcrypt::verify(password, hash) and HashParts::from_str(hash) panic in str::slice_error_fail when given a 60-byte &str containing a multi-byte UTF-8 character at certain byte positions. Any Rust code that calls bcrypt::verify (or HashParts::from_str) with an attacker-controlled hash string will panic.",
    "requiredAction": "Upgrade bcrypt to version 0.19.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xj2x-f8qw-37mr"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142593",
    "cveID": "CVE-2026-142593",
    "slug": "cve-2026-142593",
    "vendor": "RubyGems",
    "product": "rack",
    "name": "Rack: `Rack::Directory` lists directories outside the root when `..` follows a symbolic link",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "Rack::Directory#get decides whether a request path containing .. stays inside the root by expanding it lexically with File.expand_path, but then joins the original, unnormalized path onto the root and passes it to File.stat and Dir.foreach. The operating system resolves a symbolic link before applying a ..",
    "requiredAction": "Upgrade rack to version 2.2.26 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mhj6-xc86-54m8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142593"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142622",
    "cveID": "CVE-2026-142622",
    "slug": "cve-2026-142622",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Cross-Origin Auth Token Leakage Through Broadcasting JSONP Callback",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 3.1,
    "severity": "Low",
    "cwe": "CWE-346",
    "ransomware": false,
    "description": "The Pusher and Reverb broadcasters answered the /broadcasting/auth endpoint with a JSONP response when a callback parameter was present. The endpoint also accepts GET requests without CSRF protection. A malicious page could therefore load the endpoint as a script and read the channel auth token of a logged-in user.",
    "requiredAction": "Upgrade laravel/framework to version 12.53.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ww2c-pqp9-rvrq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142622"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142637",
    "cveID": "CVE-2026-142637",
    "slug": "cve-2026-142637",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Fluent Rule::exists() and Rule::unique() where() values can be interpreted as reserved predicates instead of literal values",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-943",
    "ransomware": false,
    "description": "When Rule::exists() or Rule::unique() is scoped with the fluent where() method, the condition is serialized into the string rule format and parsed again. A scalar value of NULL, NOT_NULL, or one starting with ! could be evaluated as an IS NULL, IS NOT NULL, or not-equal predicate instead of a literal comparison.",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ch34-gjmh-c4hp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142637"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-74870",
    "cveID": "CVE-2026-74870",
    "slug": "cve-2026-74870",
    "vendor": "Pip",
    "product": "openssl-encrypt",
    "name": "openssl-encrypt HSM diagnostics and debug logging expose hardware-derived data",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 2.4,
    "severity": "Low",
    "cwe": "CWE-532",
    "ransomware": false,
    "description": "The 'openssl-encrypt hsm fido2-test' and 'hsm onlykey-test' diagnostic commands unconditionally print the full derived hardware pepper as hex to the terminal (openssl_encrypt/modules/crypt_cli.py, handle_hsm_command).",
    "requiredAction": "Upgrade openssl-encrypt to version 1.4.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-p9g8-wvh4-2jmx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-74870"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-74871",
    "cveID": "CVE-2026-74871",
    "slug": "cve-2026-74871",
    "vendor": "Pip",
    "product": "openssl_encrypt",
    "name": "openssl-encrypt sequential XOR cancels the last key-derivation stage",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 6.2,
    "severity": "Medium",
    "cwe": "CWE-916",
    "ransomware": false,
    "description": "Files encrypted in sequential XOR composition mode (--xor / --use-xor-composition, on-disk format_version 8 or 10) derive a key in which the last stage cancels out. The weakness is only security-relevant for a specific, non-default configuration (see Exploitability below).",
    "requiredAction": "Upgrade openssl_encrypt to version 1.4.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vxf9-vwp6-2w43"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-74871"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-91111",
    "cveID": "CVE-2026-91111",
    "slug": "cve-2026-91111",
    "vendor": "Composer",
    "product": "silverstripe/userforms",
    "name": "silverstripe/userforms allows cross-site scripting through uploaded XML-based files",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "A file containing script could be uploaded through a user-defined form file-upload field under an XML-based file extension. The file was served inline, so the script ran in the browser of a CMS user who opened the uploaded file. Jack Wallace from Bastion Security",
    "requiredAction": "Upgrade silverstripe/userforms to version 7.1.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xp2r-69xx-wgx3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-91111"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-91110",
    "cveID": "CVE-2026-91110",
    "slug": "cve-2026-91110",
    "vendor": "Composer",
    "product": "silverstripe/framework",
    "name": "silverstripe/framework allows stored cross-site scripting through control bytes in URL schemes",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "The HTML sanitiser did not remove javascript: URLs preceded by certain control bytes. A CMS author could store content that runs JavaScript in the browser of another user who views it. Jack Wallace from Bastion Security",
    "requiredAction": "Upgrade silverstripe/framework to version 6.2.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m5w3-5gq7-2crg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-91110"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-88992",
    "cveID": "CVE-2026-88992",
    "slug": "cve-2026-88992",
    "vendor": "Composer",
    "product": "silverstripe/userforms",
    "name": "silverstripe/userforms exposes restricted uploaded files through CSV export",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "Exporting user-defined form submissions to CSV gave the exporting user access to uploaded files that they did not have permission to view. Will Frame (wpf.nz)",
    "requiredAction": "Upgrade silverstripe/userforms to version 7.1.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c7hh-3mcg-3rjx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-88992"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-6ppq-9x26-5r92",
    "cveID": "GHSA-6ppq-9x26-5r92",
    "slug": "ghsa-6ppq-9x26-5r92",
    "vendor": "Go",
    "product": "ots · Luzifer",
    "name": "OTS Expire override allows creation of non-expiring secrets despite configured maximum TTL",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "OTS allows clients to override the configured secret expiry through the expire query parameter on the secret creation endpoint. When a server is configured with a positive SECRET_EXPIRY value, sending expire=0 bypasses the configured maximum TTL and creates a secret without an expiration time.",
    "requiredAction": "Upgrade ots · Luzifer to version 1.21.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6ppq-9x26-5r92"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-92r4-rpw3-7cwm",
    "cveID": "GHSA-92r4-rpw3-7cwm",
    "slug": "ghsa-92r4-rpw3-7cwm",
    "vendor": "Go",
    "product": "ots · Luzifer",
    "name": "OTS Redis storage backend allows non-atomic one-time secret retrieval under concurrent requests",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "The Redis storage backend performs secret retrieval and deletion as two separate operations (GET followed by DEL). Under highly concurrent access to the same secret ID, more than one request may read the secret before it is deleted. This can violate the intended one-time-read property for Redis-backed deployments.",
    "requiredAction": "Upgrade ots · Luzifer to version 1.21.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-92r4-rpw3-7cwm"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142644",
    "cveID": "CVE-2026-142644",
    "slug": "cve-2026-142644",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Quadratic regex backtracking in the decimal validation rule can cause denial of service",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "The decimal validation rule counts decimal places with a regular expression that backtracks quadratically on certain input. A very long run of digits followed by an exponent (for example, a value ending in e5) passes the rule's is_numeric() check and then forces excessive regex backtracking before the match fails.",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h84h-g58v-xg2h"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142644"
      }
    ],
    "source": "GITHUB"
  },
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
  }
];
