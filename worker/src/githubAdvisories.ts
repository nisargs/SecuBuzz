export const GITHUB_ADVISORIES = [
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
  },
  {
    "cve": "CVE-2026-141469",
    "cveID": "CVE-2026-141469",
    "slug": "cve-2026-141469",
    "vendor": "npm",
    "product": "fast-xml-parser",
    "name": "fast-xml-parser: Quadratic-time (ReDoS-class) denial of service in XMLValidator attribute scanner, default options",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Reported by Nikhil Agrawal, Mettle Labs; reproduced only against a clean local install of fast-xml-parser@5.11.2 on their own machine. scanAttributeTokens in src/validator.js rescans a leading-whitespace run on every loop iteration when it hits a stray =, giving Theta(n^2) time. A few-hundred-KB input stalls the event loop for tens of seconds.",
    "requiredAction": "Upgrade fast-xml-parser to version 5.12.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7cfw-w2rf-f3jc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141469"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-jwjq-c2gw-w78m",
    "cveID": "GHSA-jwjq-c2gw-w78m",
    "slug": "ghsa-jwjq-c2gw-w78m",
    "vendor": "Pip",
    "product": "executor-engine",
    "name": "Malicious code in executor-engine (PyPI)",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.5,
    "severity": "High",
    "cwe": "CWE-506",
    "ransomware": false,
    "description": "Part of the \"Hades\" wave of the Shai-Hulud supply-chain campaign. On 2026-06-08, malicious phantom releases of executor-engine were published to PyPI using stolen credentials. The package executes a bundled JavaScript payload (via the Bun runtime) on import that harvests and exfiltrates credentials and attempts self-propagation.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jwjq-c2gw-w78m"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-2cv2-jjxv-85fg",
    "cveID": "GHSA-2cv2-jjxv-85fg",
    "slug": "ghsa-2cv2-jjxv-85fg",
    "vendor": "Pip",
    "product": "funcdesc",
    "name": "Malicious code in funcdesc (PyPI)",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.5,
    "severity": "High",
    "cwe": "CWE-506",
    "ransomware": false,
    "description": "Part of the \"Hades\" wave of the Shai-Hulud supply-chain campaign. On 2026-06-08, malicious phantom releases of funcdesc were published to PyPI using stolen credentials. The package executes a bundled JavaScript payload (via the Bun runtime) on import that harvests and exfiltrates credentials and attempts self-propagation. This entry is a summary; behavior may not be fully characterized here.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2cv2-jjxv-85fg"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-123824",
    "cveID": "CVE-2026-123824",
    "slug": "cve-2026-123824",
    "vendor": "Composer",
    "product": "symfony/config",
    "name": "Symfony: XXE (Local File Read) in Config XmlUtils::parse() via validateOnParse = true",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-611",
    "ransomware": false,
    "description": "Symfony\\Component\\Config\\Util\\XmlUtils::parse() sets $dom->validateOnParse = true immediately before calling loadXML(), and only rejects documents carrying a doctype afterwards. Enabling DTD validation makes libxml load and process the doctype during loadXML(), which includes resolving external entities.",
    "requiredAction": "Upgrade symfony/config to version 5.4.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5jff-8h8q-r5qx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-123824"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-123746",
    "cveID": "CVE-2026-123746",
    "slug": "cve-2026-123746",
    "vendor": "Composer",
    "product": "symfony/security-http",
    "name": "Symfony: Programmatic Logins Skip the checkPostAuth() Method of User Checkers",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "Security::login() and UserAuthenticatorInterface::authenticateUser() log a user in programmatically, for example after a password reset or after an email verification link. The fix for CVE-2024-50341 made Security::login() call the checkPreAuth() method of the user checker of the firewall.",
    "requiredAction": "Upgrade symfony/security-http to version 5.4.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8f57-m8wj-x65w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-123746"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141530",
    "cveID": "CVE-2026-141530",
    "slug": "cve-2026-141530",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable pure IDNA implementation skips the nameprep bidi rule, so hosts under different domains can display identically",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 3.1,
    "severity": "Low",
    "cwe": "CWE-451",
    "ransomware": false,
    "description": "Nameprep, part of IDNA2003, requires a label with a right-to-left character to have no left-to-right characters, and to start and end with a right-to-left character (Section 6 of RFC 3491 and Section 6 of RFC 3454). Without the rule, two strings with the same characters in a different order can display identically.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fccw-gx6q-mh6c"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141530"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-121949",
    "cveID": "CVE-2026-121949",
    "slug": "cve-2026-121949",
    "vendor": "Composer",
    "product": "symfony/html-sanitizer",
    "name": "Symfony: HtmlSanitizer Does Not URL-Sanitize srcset and imagesrcset Leading to Media Scheme and Host Allow-List Bypass",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-184",
    "ransomware": false,
    "description": "W3CReference::ATTRIBUTES marks srcset and imagesrcset as allowed attributes, but UrlAttributeSanitizer::getSupportedAttributes() does not list them, so no URL sanitizer is registered for either.",
    "requiredAction": "Upgrade symfony/html-sanitizer to version 6.4.50 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q8jq-xrf4-v5j8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-121949"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-118517",
    "cveID": "CVE-2026-118517",
    "slug": "cve-2026-118517",
    "vendor": "Composer",
    "product": "symfony/html-sanitizer",
    "name": "Symfony: HtmlSanitizer allowLinkHosts() / allowMediaHosts() Bypass via URLs Without a Well-Formed Authority: Incomplete Fix for CVE-2026-45066",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-184",
    "ransomware": false,
    "description": "UrlSanitizer parses URLs with league/uri, which follows RFC 3986. For a special scheme written with no authority slashes, such as http:evil.example, RFC 3986 yields scheme http, host null and path evil.example. The sanitizer then skips the host allow-list check because the host is null, and with allowRelativeLinks(true) it also waives the rejection of hostless URLs, so the URL is kept.",
    "requiredAction": "Upgrade symfony/html-sanitizer to version 6.4.50 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c76g-9c4c-gxrw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-118517"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-121373",
    "cveID": "CVE-2026-121373",
    "slug": "cve-2026-121373",
    "vendor": "Composer",
    "product": "symfony/html-sanitizer",
    "name": "Symfony: HtmlSanitizer MetaRefreshAttributeSanitizer Matches Only a Narrow Subset of the Browser Refresh Grammar: Incomplete Fix for CVE-2026-48761",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-186",
    "ransomware": false,
    "description": "The MetaRefreshAttributeSanitizer introduced for CVE-2026-48761 sanitizes the refresh URL only when the content attribute matches: The browser grammar, the WHATWG shared declarative refresh steps, is broader: the separator after the time may be ASCII whitespace alone, with no ; or ,, and the url= keyword is optional.",
    "requiredAction": "Upgrade symfony/html-sanitizer to version 6.4.50 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wm2w-4mgj-vw33"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-121373"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-118513",
    "cveID": "CVE-2026-118513",
    "slug": "cve-2026-118513",
    "vendor": "Composer",
    "product": "symfony/security-http",
    "name": "Symfony: X509Authenticator and X509AuthenticationListener Read Escaped RFC 2253 Commas and Bare Slashes Inside a DN Value as RDN Boundaries",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-290",
    "ransomware": false,
    "description": "X509Authenticator extracts the user identifier from the Subject DN (Distinguished Name) that the web server passes in $_SERVER['SSL_CLIENT_S_DN']. The fix for CVE-2026-45063 anchored that extraction to an RDN (Relative Distinguished Name) boundary: (?:^|[,/]) is not escape-aware.",
    "requiredAction": "Upgrade symfony/security-http to version 5.4.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5w3m-mfwg-9f8r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-118513"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-123125",
    "cveID": "CVE-2026-123125",
    "slug": "cve-2026-123125",
    "vendor": "Composer",
    "product": "symfony/symfony",
    "name": "Symfony: Ip Constraint public/private Modes Accept IPv4-Mapped and IPv4-Compatible IPv6 Addresses: SSRF Filter Bypass",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-184",
    "ransomware": false,
    "description": "Symfony\\Component\\Validator\\Constraints\\IpValidator decides the public, private and reserved classification for the Ip constraint's filtered modes solely from PHP's FILTER_FLAG_NO_PRIV_RANGE and FILTER_FLAG_NO_RES_RANGE flags, with no second check. Those flags are an incomplete basis for this purpose, in two ways. Whole ranges are covered by neither flag.",
    "requiredAction": "Upgrade symfony/symfony to version 5.4.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4qpf-57w4-m3wc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-123125"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-121971",
    "cveID": "CVE-2026-121971",
    "slug": "cve-2026-121971",
    "vendor": "Composer",
    "product": "symfony/http-client",
    "name": "Symfony: ScopingHttpClient Sends the Credentials of Its Default Scope to Other Origins Through Network-Path References",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "ScopingHttpClient applies the options of a scope, such as auth_bearer, auth_basic, headers or local_cert, to the URLs that match that scope only. A relative URL is resolved against the base_uri of the default scope, and the options of that scope were merged before the URL was resolved.",
    "requiredAction": "Upgrade symfony/http-client to version 5.4.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gq53-v8w2-gjhj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-121971"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-122053",
    "cveID": "CVE-2026-122053",
    "slug": "cve-2026-122053",
    "vendor": "Composer",
    "product": "symfony/serializer",
    "name": "Symfony: ObjectNormalizer Dotted-Key Property-Path Traversal Bypasses #[Ignore] on Nested Objects",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-915",
    "ransomware": false,
    "description": "ObjectNormalizer::isAllowedAttribute() treats any attribute name containing . (and, from 6.4, [) as writable, and setAttributeValue() hands the name straight to PropertyAccessor::setValue(), which parses it as a property path and traverses into the nested object. A payload key such as customer.admin therefore writes to $order->customer->admin, bypassing the #[Ignore] metadata of the nested class.",
    "requiredAction": "Upgrade symfony/serializer to version 5.4.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hqp2-7rr8-hf26"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-122053"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-123339",
    "cveID": "CVE-2026-123339",
    "slug": "cve-2026-123339",
    "vendor": "Composer",
    "product": "symfony/http-kernel",
    "name": "Symfony: Inline Fragments Let Untrusted Forwarded Headers Set the Host, Scheme and Port of the URLs Generated for the Main Request",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-348",
    "ransomware": false,
    "description": "When a page renders an inline fragment, with render() in Twig or with an ESI tag rendered inline because no gateway cache is used, SubRequestHandler adds 127.0.0.1 to the trusted proxies while the sub-request runs, with the trusted header set of the application, so that the internal sub-request is trusted.",
    "requiredAction": "Upgrade symfony/http-kernel to version 5.4.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wg5q-m2ww-f3c9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-123339"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-123119",
    "cveID": "CVE-2026-123119",
    "slug": "cve-2026-123119",
    "vendor": "Composer",
    "product": "symfony/http-client",
    "name": "Symfony: NoPrivateNetworkHttpClient Does Not Pin the Checked IP of Cached Hosts, Letting DNS Rebinding Enumerate Internal Ports: Incomplete Fix for CVE-2024-50342",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "NoPrivateNetworkHttpClient resolves the host of each request and checks the IP before connecting. To make the decorated client connect to that same IP, it passes the IP with the resolve option. It also caches the IP of each host. But it passed the IP with resolve only when it resolved a host for the first time.",
    "requiredAction": "Upgrade symfony/http-client to version 5.4.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c7hm-wqwp-f9v8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-123119"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-58250",
    "cveID": "CVE-2026-58250",
    "slug": "cve-2026-58250",
    "vendor": "Go",
    "product": "nats-server (v2) · nats-io",
    "name": "NATS Server: Denial of service via repeated pre-authentication leafnode INFO messages",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-476",
    "ransomware": false,
    "description": "NATS.io is a high performance open source pub-sub distributed communication technology, built for the cloud, on-premise, IoT and edge computing. The NATS Server supports leafnode connections between servers. An unauthenticated peer with network access to a leafnode listener with compression enabled could crash the server during the pre-authentication leafnode handshake.",
    "requiredAction": "Upgrade nats-server (v2) · nats-io to version 2.11.17 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3g5q-cfh2-cq67"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-58250"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-118515",
    "cveID": "CVE-2026-118515",
    "slug": "cve-2026-118515",
    "vendor": "Composer",
    "product": "symfony/serializer",
    "name": "Symfony: The Serializer Builds UploadedFile Objects From Request Data, Letting a Client Point an Upload at Any Server File",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.4,
    "severity": "High",
    "cwe": "CWE-73",
    "ransomware": false,
    "description": "DataUriNormalizer builds \\SplFileInfo, \\SplFileObject and Symfony\\Component\\HttpFoundation\\File\\File objects from data URIs, for those exact types only. A property typed with a subclass of them, like UploadedFile, was left to ObjectNormalizer, which instantiated it through its constructor from the denormalized data, path, original name and test flag included.",
    "requiredAction": "Upgrade symfony/serializer to version 5.4.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h38r-xrmh-cwhr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-118515"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141523",
    "cveID": "CVE-2026-141523",
    "slug": "cve-2026-141523",
    "vendor": "RubyGems",
    "product": "json",
    "name": "Ruby JSON: Out of Bound Write in parser when `allow_control_characters: true` is enabled",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-787",
    "ransomware": false,
    "description": "Parsing invalid JSON with the allow_control_characters: true option enabled can result in an out of bound write, potentially corrupting the heap, but more likely a VM crash.",
    "requiredAction": "Upgrade json to version 2.18.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cjpr-jw2g-fw99"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141523"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-118516",
    "cveID": "CVE-2026-118516",
    "slug": "cve-2026-118516",
    "vendor": "Composer",
    "product": "symfony/routing",
    "name": "Symfony: Host Placeholders Can Match the Start of the Path in Compiled URL Matchers, Bypassing Path-Based Access Control",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "For routes that have a host, CompiledUrlMatcher matches the string $host.'.'.$pathinfo against the host regexp followed by the path regexp. A host placeholder could match /, so it could eat the start of the path, while UrlMatcher matches the host and the path separately and finds no route.",
    "requiredAction": "Upgrade symfony/routing to version 5.4.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xqw3-x93m-887x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-118516"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140252",
    "cveID": "CVE-2026-140252",
    "slug": "cve-2026-140252",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar UnpackSync never completes sync-stream extraction after any failing entry (PEND/UNPEND imbalance)",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-667",
    "ransomware": false,
    "description": "When node-tar's synchronous stream extraction (tar.x({ sync: true }) without the file option, or a directly-constructed UnpackSync stream) processes any archive entry that fails, the stream never emits end, finish, or close. A single failing entry, for example a hardlink whose target does not exist (one 512-byte entry), emits a TAR_ENTRY_ERROR warning and then hangs the stream.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-25mm-r35j-6hgm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140252"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140015",
    "cveID": "CVE-2026-140015",
    "slug": "cve-2026-140015",
    "vendor": "RubyGems",
    "product": "websocket-driver",
    "name": "websocket-driver: Memory exhaustion triggered by buffering of data received after socket is closed",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "A WebSocket server implemented using websocket-driver can be made to buffer data in memory indefinitely by a client that connects, sends a single close frame, and then leaves its side of the connection open while it continues to send more data over the connection.",
    "requiredAction": "Upgrade websocket-driver to version 0.9.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7c6x-34q5-4g2j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140015"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140001",
    "cveID": "CVE-2026-140001",
    "slug": "cve-2026-140001",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Memory exhaustion triggered by buffering of zero-length fragmented frames",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "A server accepting WebSocket connections using websocket-driver can be made to run out of memory by a client sending an indefinite stream of zero-length fragmented message frames.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7487-9gcw-9w8w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140001"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140002",
    "cveID": "CVE-2026-140002",
    "slug": "cve-2026-140002",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Memory exhaustion triggered by buffering of data received after socket is closed",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "A WebSocket server implemented using websocket-driver can be made to buffer data in memory indefinitely by a client that connects, sends a single close frame, and then leaves its side of the connection open while it continues to send more data over the connection.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v674-7268-hvqh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140002"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140095",
    "cveID": "CVE-2026-140095",
    "slug": "cve-2026-140095",
    "vendor": "Pip",
    "product": "semver",
    "name": "python-semver: Super-quadratic ReDoS in _LAST_NUMBER via attacker-controlled version strings",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "python-semver/python-semver is the Python Semantic Versioning library published on PyPI as semver. At src/semver/version.py:95 it defines: The pattern is used by bump_build() to find and increment the last numeric component of a version string's build metadata.",
    "requiredAction": "Upgrade semver to version 3.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3qgw-g8j9-rcg4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140095"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140098",
    "cveID": "CVE-2026-140098",
    "slug": "cve-2026-140098",
    "vendor": "npm",
    "product": "vite",
    "name": "Vite [beta only]: files otuside `server.fs.allow` and not included in `server.fs.deny` can be served by two requests using `?worker`",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "With 8.4.0-beta.1, the contents of files that are outside server.fs.allow and not included in server.fs.deny can be returned to the browser.",
    "requiredAction": "Upgrade vite to version 8.4.0-beta.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qppr-rxr4-jjq2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140098"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140014",
    "cveID": "CVE-2026-140014",
    "slug": "cve-2026-140014",
    "vendor": "Rust (Cargo)",
    "product": "cookie",
    "name": "cookie: Private cookie nonces can repeat in processes that fork",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-323",
    "ransomware": false,
    "description": "Only applications that call fork() and then add private (encrypted) cookies on the thread that forked, in more than one of the resulting processes. This is an uncommon way to deploy a Rust web application. In particular: Rocket is not affected. axum is not affected as normally run. It is affected only when an application forks worker processes itself and runs each on a current-thread runtime.",
    "requiredAction": "Upgrade cookie to version 0.18.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8wcq-xq25-7fhm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140014"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140099",
    "cveID": "CVE-2026-140099",
    "slug": "cve-2026-140099",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: RSA multi-prime private keys are read as two-prime keys, and signatures leak a factor of the modulus",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "pki.privateKeyFromPem() and pki.privateKeyFromAsn1() ignore the RSAPrivateKey version and the otherPrimeInfos field, so a multi-prime RSA key is read with only its first two primes. Signatures made with such a key are invalid, and each one reveals a factor of the modulus to anyone who sees it. Fixed in node-forge 1.4.4.",
    "requiredAction": "Upgrade node-forge to version 1.4.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w73w-hhm4-q25p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140099"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140102",
    "cveID": "CVE-2026-140102",
    "slug": "cve-2026-140102",
    "vendor": "npm",
    "product": "http-proxy-middleware",
    "name": "http-proxy-middleware: Unauthenticated remote gateway crash via an `Upgrade` request to a path outside `pathFilter` followed by a TCP RST (ws: true)",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "1. run gateway.js 2. run client.js 3. gateway process crash A remote unauthenticated attacker can crash the whole gateway process with a single Upgrade request and a TCP RST, even when on.error and the server's error and clientError events are all handled.",
    "requiredAction": "Upgrade http-proxy-middleware to version 2.0.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hvp5-3mrg-q5hg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140102"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-955h-xwp6-26x3",
    "cveID": "GHSA-955h-xwp6-26x3",
    "slug": "ghsa-955h-xwp6-26x3",
    "vendor": "Go",
    "product": "siyuan (kernel) · siyuan-note",
    "name": "SiYuan Publish service exposes block memos to Readers",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "The SiYuan Publish service could include editor-authored block memos in rendered block responses sent to Readers. Visitors could also receive those memos when Publish authentication was disabled. This exposed private memo text associated with blocks the visitor could already read. Stable releases through 3.8.11 are affected.",
    "requiredAction": "Upgrade siyuan (kernel) · siyuan-note to version 0.0.0-20261122171300-b54e69e74e63 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-955h-xwp6-26x3"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140012",
    "cveID": "CVE-2026-140012",
    "slug": "cve-2026-140012",
    "vendor": "npm",
    "product": "terser",
    "name": "Terser: Input sourcemap sourcesContent leaks, revealing input source code",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-540",
    "ransomware": false,
    "description": "Leakage of user source code, which may include comments, constants with secret tokens, etc. When using Terser with an input sourcemap (sourceMap.content), and this input sourcemap has original source information (sourcesContent), Terser leaks this sourcesContent into the output, even when the user specified includeSources: false to opt-out.",
    "requiredAction": "Upgrade terser to version 4.8.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6jpm-p5cq-9q44"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140012"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139998",
    "cveID": "CVE-2026-139998",
    "slug": "cve-2026-139998",
    "vendor": "npm",
    "product": "react-router",
    "name": "React Router: Polynomial-time ReDoS in matchPath and matchRoutes trailing-slash handling",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "A vulnerability in React Router’s route matching may cause excessive CPU consumption when processing specially crafted paths, potentially resulting in denial of service. Affected Modes: Declarative, Data, Framework, RSC Data (unstable), and RSC Framework (unstable). Impact may occur in the browser or on the server, depending on where route matching runs.",
    "requiredAction": "Upgrade react-router to version 7.18.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x8j4-g9rr-8j87"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139998"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139999",
    "cveID": "CVE-2026-139999",
    "slug": "cve-2026-139999",
    "vendor": "npm",
    "product": "react-router",
    "name": "React Router: Cross-scheme CSRF bypass in Origin validation",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6,
    "severity": "Medium",
    "cwe": "CWE-352",
    "ransomware": false,
    "description": "A flaw in React Router’s server-side origin validation may allow cross-site request forgery under certain deployment and session configurations, potentially enabling unauthorized actions on behalf of authenticated users. Affected Modes: Framework, RSC Data (unstable), and RSC Framework (unstable).",
    "requiredAction": "Upgrade react-router to version 7.18.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8wpx-2pj4-ggvx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139999"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139997",
    "cveID": "CVE-2026-139997",
    "slug": "cve-2026-139997",
    "vendor": "npm",
    "product": "react-router",
    "name": "React Router: Open redirect via tab character in redirect() paths — bypass of the CVE-2026-53669 / CVE-2026-40181 normalization",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-601",
    "ransomware": false,
    "description": "Improper redirect URL handling in React Router may allow applications using untrusted redirect destinations to send users to attacker-controlled websites, potentially facilitating phishing attacks. Affected Modes: Data, Framework, RSC Data (unstable), and RSC Framework (unstable). Exploitation requires an application to use attacker-controlled input as a redirect destination.",
    "requiredAction": "Upgrade react-router to version 7.18.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7m2v-44vx-v55w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139997"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140003",
    "cveID": "CVE-2026-140003",
    "slug": "cve-2026-140003",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Denial of service triggered by malformed Sec-WebSocket-Key1 header",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "An unauthenticated remote client can trigger an instant crash and denial of service by sending a WebSocket draft76 handshake with specially crafted headers.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c4gv-fww2-jp3r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140003"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140016",
    "cveID": "CVE-2026-140016",
    "slug": "cve-2026-140016",
    "vendor": "RubyGems",
    "product": "websocket-driver",
    "name": "websocket-driver: Message corruption and denial of service triggered by crafted client message",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "An unauthenticated remote client can trigger message corruption and denial of service by starting a draft75 or draft76 WebSocket connection and sending a brief sequence of bytes. The byte sequence is parsed incorrectly and can lead to duplicate messages or server crash.",
    "requiredAction": "Upgrade websocket-driver to version 0.9.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pf93-24xc-xgxc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140016"
      }
    ],
    "source": "GITHUB"
  }
];
