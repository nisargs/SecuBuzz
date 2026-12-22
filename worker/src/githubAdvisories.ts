export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-63484",
    "cveID": "CVE-2026-63484",
    "slug": "cve-2026-63484",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-rest",
    "name": "OpenAM has stored SSRF via entitlement listener registration",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "The entitlement listener REST endpoint (POST /openam/ws/1/entitlement/listener) registers a client-supplied url as a policy-change notification callback without validating its scheme, host or address.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-rest to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g499-5qm8-4grm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63484"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63468",
    "cveID": "CVE-2026-63468",
    "slug": "cve-2026-63468",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-entitlements",
    "name": "OpenAM has remote code execution via XACML policy import",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-470",
    "ransomware": false,
    "description": "The XACML policy import endpoint (/xacml/policies) instantiates arbitrary classes from attacker-controlled XACML XML. XACMLPrivilegeUtils.createDefaultObject() calls Class.forName(className).newInstance(), where className is taken from the DataType attribute of <AttributeValue> elements in the imported policy, with no allowlist.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-entitlements to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f4gj-9m66-8rcx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63468"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63467",
    "cveID": "CVE-2026-63467",
    "slug": "cve-2026-63467",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-oauth2",
    "name": "OpenAM has SSRF in OIDC dynamic client registration",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "The OpenID Connect dynamic client registration endpoint (POST /oauth2/connect/register) fetches the client-supplied sector_identifier_uri without validating the URL's scheme, host, or address. This lets an attacker make the server issue an HTTP GET to an arbitrary URL — a server-side request forgery (SSRF).",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-oauth2 to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7c7p-4mff-c9vg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63467"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63463",
    "cveID": "CVE-2026-63463",
    "slug": "cve-2026-63463",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-core",
    "name": "OpenAM has unauthenticated stored SSRF (JAXRPC notification registration)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.3,
    "severity": "High",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "An unauthenticated attacker can register an arbitrary callback URL via the legacy JAXRPC endpoint (/jaxrpc/*, methods registerNotificationURL / registerNotificationURL_idrepo). OpenAM then sends a server-side HTTP POST to every registered URL on each service-configuration change, resulting in a persistent, stored server-side request forgery (SSRF).",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-core to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w858-46wv-v45w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63463"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63347",
    "cveID": "CVE-2026-63347",
    "slug": "cve-2026-63347",
    "vendor": "Pip",
    "product": "suricata-update",
    "name": "suricata-update: rule archive path traversal allows arbitrary file write",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "suricata-update's embedded-file handling for downloaded rule archives did not confine destination paths for files referenced by rule keywords such as lua, filemd5, filesha1, and filesha256. A malicious tar or zip rule archive can reference members containing ../ so that suricata-update writes attacker-controlled files outside the configured rules directory. Upgrade to suricata-update 1.3.8.",
    "requiredAction": "Upgrade suricata-update to version 1.3.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6v4p-4w5x-9fp2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63347"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-81874",
    "cveID": "CVE-2026-81874",
    "slug": "cve-2026-81874",
    "vendor": "npm",
    "product": "keyguard-express",
    "name": "KeyGuard Express has cross-tenant authorization bypass in org-scoped admin tokens",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "keyguard-express supports two admin token roles: owner (full access) and org_admin (intended to be scoped to a single organization). The middleware requireOrgAccess only verified that a calling token had an organization assigned to it — it did not verify that the organization matched the specific resource being acted on.",
    "requiredAction": "Upgrade keyguard-express to version 0.4.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f3h5-h6ch-chp2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-81874"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62366",
    "cveID": "CVE-2026-62366",
    "slug": "cve-2026-62366",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.opendj:opendj-core",
    "name": "OpenDJ has unauthenticated stack exhaustion when decoding an LDAP search filter (DoS)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "The LDAP search-filter BER decoder recurses over nested AND/OR/NOT components without a depth limit. The existing nesting limit is enforced only during filter evaluation, which runs after decoding. An unauthenticated client can send a single small SearchRequest with a deeply nested filter that overflows the JVM stack (StackOverflowError) at message-decode time, before any authorization check.",
    "requiredAction": "Upgrade org.openidentityplatform.opendj:opendj-core to version 5.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rv4q-c6mr-wxp7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62366"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63479",
    "cveID": "CVE-2026-63479",
    "slug": "cve-2026-63479",
    "vendor": "Go",
    "product": "devguard · l3montree-dev",
    "name": "DevGuard: Broken Object-Level Authorization on GET endpoints leaks dependency-vulnerability details and release SBOMs/VEX across tenants (including private assets)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "DevGuard's multi-tenant backend exposes several read (GET) endpoints that look up resources—dependency vulnerabilities and releases—by a raw UUID taken from the URL path, without verifying that the UUID belongs to the organization/project/asset identified in the same URL, or to the authenticated user.",
    "requiredAction": "Upgrade devguard · l3montree-dev to version 1.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rc2h-3q45-5h55"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63479"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62261",
    "cveID": "CVE-2026-62261",
    "slug": "cve-2026-62261",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-scripting",
    "name": "OpenAM: Groovy script sandbox escape leads to authenticated RCE",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 9.9,
    "severity": "Critical",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "OpenAM sandboxes Groovy scripts with org.kohsuke.groovy.sandbox, which only intercepts runtime calls. The Groovy compiler is configured with no AST-transform restriction, so compile-time annotations such as @groovy.transform.ASTTest and @Grab execute arbitrary code during compilation, before the runtime sandbox applies.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-scripting to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5hgj-6j53-p729"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62261"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-61787",
    "cveID": "CVE-2026-61787",
    "slug": "cve-2026-61787",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-idpdiscovery",
    "name": "OpenAM has Open Redirect in SAML2/IDFF IDP Discovery Endpoints",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-601",
    "ransomware": false,
    "description": "Summary. The SAML 2.0 / ID-FF IDP discovery reader and writer endpoints redirect the browser without validating the destination, allowing an attacker to redirect users from a trusted OpenAM domain to an arbitrary external site. Affected endpoints. /saml2reader, /saml2writer, /idffreader, /idffwriter (CookieReaderServlet / CookieWriterServlet). No authentication required. Impact.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-idpdiscovery to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2pf8-52jh-5x3m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-61787"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145165",
    "cveID": "CVE-2026-145165",
    "slug": "cve-2026-145165",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Many nodes from deeply nested or wide documents cause excessive CPU use in removeSubsets()",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Applications that pass many nodes of untrusted HTML or XML documents to domutils' removeSubsets() are affected. css-select calls it on the context nodes whenever a query is given an array of roots, such as selectAll(query, nodes) and cheerio's .find().",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-42h4-gpjh-8xhf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145165"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145168",
    "cveID": "CVE-2026-145168",
    "slug": "cve-2026-145168",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Deeply nested documents make find() and findAll() take quadratic time",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Applications that search untrusted HTML or XML documents with domutils' find() or findAll(), or with the helpers built on find() (filter(), getElements(), getElementsByTagName(), getElementsByClassName() and getElementsByTagType()), are affected.",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qx47-vpjg-465w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145168"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145167",
    "cveID": "CVE-2026-145167",
    "slug": "cve-2026-145167",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Deeply nested documents overflow the call stack during text extraction",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-674",
    "ransomware": false,
    "description": "Applications that extract text from untrusted HTML or XML documents with domutils' getText(), textContent() or innerText() are affected. These functions called themselves once per level of the document, so a deeply nested document exhausts the JavaScript call stack and makes them throw a RangeError. On Node.js with its default stack size, 10,000 nested tags (30 KB) are enough for domutils 4.0.2.",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f3vc-4w2g-4762"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145167"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145166",
    "cveID": "CVE-2026-145166",
    "slug": "cve-2026-145166",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Deeply nested documents overflow the call stack in findOne(), existsOne() and getElementById()",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-674",
    "ransomware": false,
    "description": "Applications that search untrusted HTML or XML documents with domutils' findOne(), existsOne() or getElementById() are affected. These functions recursed once per level of the document, so a deeply nested document exhausts the JavaScript call stack and makes them throw a RangeError. On Node.js with its default stack size, 20,000 nested tags (60 KB) are enough for domutils 4.0.2.",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5pwf-qwq7-cwxj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145166"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145158",
    "cveID": "CVE-2026-145158",
    "slug": "cve-2026-145158",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Comparing the positions of deeply nested nodes takes quadratic time",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Applications that call domutils' compareDocumentPosition() or uniqueSort() on nodes of untrusted HTML or XML documents are affected. compareDocumentPosition() built each node's chain of ancestors with unshift(), which moves every entry already in the chain, so comparing two nodes took time quadratic in their depth.",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pvqx-4ghw-x6gp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145158"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-154431",
    "cveID": "CVE-2026-154431",
    "slug": "cve-2026-154431",
    "vendor": "npm",
    "product": "@hono/aws-lambda",
    "name": "Hono: AWS Lambda adapters put the `Host` header into the request URL without a check, leading to path confusion behind an Application Load Balancer",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "The AWS Lambda adapter joined the Host header and the path as text to build the request URL, and did not check the Host value. A value such as x/admin# changed the path that Hono routes on.",
    "requiredAction": "Upgrade @hono/aws-lambda to version 1.0.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fchq-xxfc-3c5m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-154431"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-152641",
    "cveID": "CVE-2026-152641",
    "slug": "cve-2026-152641",
    "vendor": "Composer",
    "product": "contao/core-bundle",
    "name": "Contao: Stored cross-site scripting via the CSV import",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Backend users who can edit list or table content elements can inject arbitrary HTML via the CSV import.",
    "requiredAction": "Upgrade contao/core-bundle to version 5.3.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mrxc-hhfq-r2qm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-152641"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-150312",
    "cveID": "CVE-2026-150312",
    "slug": "cve-2026-150312",
    "vendor": "Pip",
    "product": "pypdf",
    "name": " pypdf allows excessive memory use through crafted CMap entries",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "An attacker who uses this vulnerability can craft a PDF which leads to large memory usage. This requires loading the cmaps of the file, where too large entries were only rejected after already splitting the input. This has been fixed in pypdf==7.2.0. If you cannot upgrade yet, consider applying the changes from PR #4531.",
    "requiredAction": "Upgrade pypdf to version 7.2.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vxwm-8m4v-3m2w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-150312"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-147643",
    "cveID": "CVE-2026-147643",
    "slug": "cve-2026-147643",
    "vendor": "Composer",
    "product": "guzzlehttp/guzzle",
    "name": "Guzzle: Reparsed URI string can bypass host-based checks",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "In affected versions, the client can parse a URI string twice: as given, and again from the string form of the URI it built. When another PSR-7 implementation supplies that URI, through the uri_factory option or a base_uri object, it can hold a host that is not a valid URI host, and the second parse can then read another host or port. The request is sent there. The issue is fixed in 8.5.5.",
    "requiredAction": "Upgrade guzzlehttp/guzzle to version 8.5.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2g6w-c7gx-fxj8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147643"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145650",
    "cveID": "CVE-2026-145650",
    "slug": "cve-2026-145650",
    "vendor": "npm",
    "product": "pnpm",
    "name": "pnpm v12 global-virtual-store escape: dependency manifest version path traversal writes files outside the store",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "On the Rust pnpm v12 install path, a dependency's package.json version string is copied verbatim into the global-virtual-store slot directory and never checked for path traversal.",
    "requiredAction": "Upgrade pnpm to version 12.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jg5c-8mvg-5wph"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145650"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144776",
    "cveID": "CVE-2026-144776",
    "slug": "cve-2026-144776",
    "vendor": "npm",
    "product": "es-toolkit",
    "name": "es-toolkit `compat` `template` compiles attacker-controlled options into executable source (three injection sites)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "template in es-toolkit/compat assembles the body of a JavaScript function as a string and compiles it with new Function. Three separate values taken from the caller's options object are spliced into that source with no validation: 1. options.variable — spliced into the generated function's parameter list 2. the keys of options.imports — passed to new Function as parameter names 3.",
    "requiredAction": "Upgrade es-toolkit to version 1.53.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mc5p-3gj7-h877"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144776"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144684",
    "cveID": "CVE-2026-144684",
    "slug": "cve-2026-144684",
    "vendor": "npm",
    "product": "postcss-selector-parser",
    "name": "postcss-selector-parser: Quadratic complexity in selector parsing allows CPU exhaustion",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Four code paths made selector parsing quadratic, so a crafted selector of tens of kilobytes can occupy a CPU core for seconds (a 48 KB selector takes about 21 s). Only services that parse untrusted selectors synchronously are exposed. Build-time use on trusted CSS is not affected.",
    "requiredAction": "Upgrade postcss-selector-parser to version 6.1.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-67xj-gfww-g738"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144684"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141598",
    "cveID": "CVE-2026-141598",
    "slug": "cve-2026-141598",
    "vendor": "Pip",
    "product": "wcmatch",
    "name": "Wildcard Match: Polynomial-time ReDoS when matching untrusted paths against patterns with several `**` (`GLOBSTAR`)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "When the GLOBSTAR flag is enabled, matching a long path against a pattern that has three or more separated by other text, such as /src//test//.py, takes time that grows as a high power of the path length. A path of a few kilobytes can keep one CPU core busy for seconds to minutes.",
    "requiredAction": "Upgrade wcmatch to version 13.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5fhc-4v76-7q52"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141598"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141323",
    "cveID": "CVE-2026-141323",
    "slug": "cve-2026-141323",
    "vendor": "npm",
    "product": "better-auth",
    "name": "better-auth: Phone numbers can be claimed before they are verified",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "Unverified numbers. Sign-up and other flows could save a phone number on an account before anyone proved they own it. Phone sign-in then picked whichever account held the number. A one-time code (OTP) proves who controls the phone, not who owns that account. Shared codes. Phone verification codes were stored next to codes from other flows without a separate namespace.",
    "requiredAction": "Upgrade better-auth to version 1.7.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q747-mqgr-4gh7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141323"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139876",
    "cveID": "CVE-2026-139876",
    "slug": "cve-2026-139876",
    "vendor": "npm",
    "product": "axios",
    "name": "axios: Prototype-polluted unsubscribe causes an uncaught exception in fetch signal cleanup",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-1321",
    "ransomware": false,
    "description": "axios versions 1.7.6 through 1.20.0 contain an unsafe prototype-chain method lookup in fetch-adapter signal cleanup. If another vulnerability has polluted Object.prototype.unsubscribe, axios may treat that inherited value as a signal method when a request uses the fetch adapter with a real AbortSignal.",
    "requiredAction": "Upgrade axios to version 1.21.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6746-99mh-37fc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139876"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137952",
    "cveID": "CVE-2026-137952",
    "slug": "cve-2026-137952",
    "vendor": "Pip",
    "product": "svglib",
    "name": "svglib: Unbounded Recursive Fragment Expansion and Exponential DoS via Internal <image href=\"#...\"> Vector References in SvgRenderer.renderNode()",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "In svglib <= 2.4.0 (HEAD commit b1f78e7), SvgRenderer.renderNode() (src/svglib/svglib.py:1636-1652) allows <image xlink:href=\"#...\"> / <image href=\"#...\"> elements to resolve and recursively render arbitrary internal document fragments (self.renderNode(target)) without enforcing any of the resource limits (MAX_USE_EXPANSIONS = 1000, MAX_USE_CLONED_ELEMENTS = 10000) or cycle-detection...",
    "requiredAction": "Upgrade svglib to version 2.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cmj4-5g24-pp37"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137952"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-112307",
    "cveID": "CVE-2026-112307",
    "slug": "cve-2026-112307",
    "vendor": "Pip",
    "product": "sqlparse",
    "name": "sqlparse: Generated PHP snippets allow code injection through unescaped `$` interpolation",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6.2,
    "severity": "Medium",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "The fix for GHSA-3496-9g83-7v6x escapes backslashes before quotes in both output filters, and it correctly closes the backslash-neutralisation primitive it was written against. However, the two output languages are not symmetric. A Python single-quoted string can only be escaped from via ' or a raw newline. A PHP double-quoted string additionally performs variable interpolation.",
    "requiredAction": "Upgrade sqlparse to version 0.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xmww-55xg-h3vc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-112307"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-93606",
    "cveID": "CVE-2026-93606",
    "slug": "cve-2026-93606",
    "vendor": "npm",
    "product": "vm2",
    "name": "vm2 host Promise species handling allows sandbox escape",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-693",
    "ransomware": false,
    "description": "When the embedder hands the sandbox a host-realm Promise (the return value of any exposed async host API), vm2 relies on its bridge to sanitize rejection reasons before they reach sandbox code. Two facts combine to bypass that: 1.",
    "requiredAction": "Upgrade vm2 to version 3.12.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6454-5x88-m6jw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-93606"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-93603",
    "cveID": "CVE-2026-93603",
    "slug": "cve-2026-93603",
    "vendor": "npm",
    "product": "vm2",
    "name": "vm2: Sandbox escape to host RCE via nullish this-receiver on non-strict host function",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "If the host exposes an ordinary function into the sandbox and sandboxed code calls it without a receiver, V8 binds this to the host's global object. vm2 passes that global straight back, so the sandbox can read this.process and run arbitrary commands on the host. Exposing functions is vm2's normal use case, so this breaks the sandbox's core guarantee.",
    "requiredAction": "Upgrade vm2 to version 3.12.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j89j-5m6r-cr2q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-93603"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-149638",
    "cveID": "CVE-2026-149638",
    "slug": "cve-2026-149638",
    "vendor": "Java (Maven)",
    "product": "com.vaadin:vaadin",
    "name": "Vaadin Flow does not enforce configured upload limits on non-multipart requests",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "The request size, file size and file count limits that a Vaadin Flow application configures for an upload, on an UploadHandler or on the legacy StreamReceiver, were only enforced for multipart/form-data requests. An upload sent as the raw request body was not checked against them.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g2p2-75pc-2pm6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149638"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137940",
    "cveID": "CVE-2026-137940",
    "slug": "cve-2026-137940",
    "vendor": "Pip",
    "product": "pillow",
    "name": "Pillow: ImageMath integer division and modulo can trigger a hardware exception",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.7,
    "severity": "Medium",
    "cwe": "CWE-190",
    "ransomware": false,
    "description": "ImageMath's integer divide and modulo operators guard against a zero divisor but not against INT32_MIN divided by -1, which overflows and raises a hardware divide exception. A mode-I image carrying INT32_MIN is obtainable from a crafted TIFF, so an application that runs an ImageMath divide or modulo against a -1 operand can be crashed.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rr9w-vmjp-9cg9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137940"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-149639",
    "cveID": "CVE-2026-149639",
    "slug": "cve-2026-149639",
    "vendor": "Java (Maven)",
    "product": "com.vaadin:vaadin",
    "name": "Vaadin Flow allows forged JavaScript parameter types and cross-site scripting",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 2.1,
    "severity": "Low",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Vaadin Flow did not prevent application data from using the reserved keys of JSON objects passed as parameters of Element.executeJs, callJsFunction or a JsFunction capture. An application that passes a JsonNode, a Map or a bean whose keys come from data lets whoever wrote that data send specially crafted JSON structures that the browser interprets as Flow's own.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q4r3-45q2-2846"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149639"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-120326",
    "cveID": "CVE-2026-120326",
    "slug": "cve-2026-120326",
    "vendor": "Java (Maven)",
    "product": "com.vaadin:flow-server",
    "name": "Vaadin Flow allows Content-Disposition parameter injection through download filenames",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 2,
    "severity": "Low",
    "cwe": "CWE-116",
    "ransomware": false,
    "description": "DownloadEvent.setFileName(String) writes the download file name into the Content-Disposition header without escaping it. For a pure US-ASCII name the header is built as attachment; filename=\"<name>\" with the name inserted verbatim, so a double quote in the name closes the quoted string early and the rest is read by the browser as further header parameters.",
    "requiredAction": "Upgrade com.vaadin:flow-server to version 24.9.31 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hcrc-q55c-m29x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120326"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-107588",
    "cveID": "CVE-2026-107588",
    "slug": "cve-2026-107588",
    "vendor": "Java (Maven)",
    "product": "com.vaadin:vaadin",
    "name": "Highcharts library bundled with Vaadin Charts has multiple vulnerabilities",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 2.1,
    "severity": "Low",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Vaadin Charts bundles Highcharts pinned to an exact version, so an application cannot remove these vulnerabilities by upgrading Highcharts on its own.",
    "requiredAction": "Upgrade com.vaadin:vaadin to version 23.6.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cfx6-c7xx-c77g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-107588"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-149205",
    "cveID": "CVE-2026-149205",
    "slug": "cve-2026-149205",
    "vendor": "Pip",
    "product": "numcodecs",
    "name": "numcodecs: Arbitrary code execution when decoding data with the Pickle codec",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-502",
    "ransomware": false,
    "description": "The numcodecs.pickles.Pickle codec decodes data by calling pickle.loads on the input buffer. Deserializing untrusted pickle data can execute arbitrary code during decoding.",
    "requiredAction": "Upgrade numcodecs to version 0.17.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jqc8-qjfv-5m6r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149205"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145573",
    "cveID": "CVE-2026-145573",
    "slug": "cve-2026-145573",
    "vendor": "Pip",
    "product": "ultrajson",
    "name": "ultrajson leaks objects returned by a recursive `default` handler",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "ultrajson leaks one reference on every failed ujson.dumps()/ujson.dump()/ujson.encode() call if it uses a default= handler and that handler recursively returns an unserializable object until ultrajson's recursion limit kicks in.",
    "requiredAction": "Upgrade ultrajson to version 6.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8g3h-c45c-7pg3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145573"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-134166",
    "cveID": "CVE-2026-134166",
    "slug": "cve-2026-134166",
    "vendor": "npm",
    "product": "probe-image-size",
    "name": "probe-image-size WebP stream parser buffers an attacker-declared EXIF chunk without limit",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "In the stream and URL paths, a WebP file that declares an EXIF chunk of length 0xFFFFFFF0 makes the parser buffer every byte it receives while waiting for that chunk, and the probe never resolves. In the test, 1,500 MB sent gave 1,564 MB of resident memory.",
    "requiredAction": "Upgrade probe-image-size to version 7.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5v8x-rm7w-m4c7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134166"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-134165",
    "cveID": "CVE-2026-134165",
    "slug": "cve-2026-134165",
    "vendor": "npm",
    "product": "probe-image-size",
    "name": "probe-image-size AVIF stream parser buffers an attacker-declared ftyp box without limit",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "In the stream and URL paths, an AVIF file whose first ftyp box declares a size of 0xFFFFFFF0 makes the parser buffer every byte it receives while waiting for that box, and the probe never resolves. In the test, 800 MB sent gave 860 MB of resident memory.",
    "requiredAction": "Upgrade probe-image-size to version 7.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7pqp-3q23-mwr8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134165"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-134164",
    "cveID": "CVE-2026-134164",
    "slug": "cve-2026-134164",
    "vendor": "npm",
    "product": "probe-image-size",
    "name": "probe-image-size EXIF sub-IFD fan-out blocks the event loop (9.6 KB JPEG, 23 s)",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "A 9.6 KB JPEG whose EXIF IFD points back at itself through many sub-IFD tags makes probe.sync block the event loop for about 23 seconds. The cost grows about 15x each time the entry count doubles. The same code runs for probe(stream) and probe(url).",
    "requiredAction": "Upgrade probe-image-size to version 7.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gvwc-5hr5-44p8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134164"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-110803",
    "cveID": "CVE-2026-110803",
    "slug": "cve-2026-110803",
    "vendor": "Java (Maven)",
    "product": "com.vaadin:vaadin-server",
    "name": "Vaadin Framework 8 session lock leak allows denial of service",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "VaadinService.requestEnd() in Vaadin Framework 8 locks the session and then reads the v-uiId request parameter outside the block that releases the lock. A request carrying a non-numeric v-uiId makes Integer.parseInt throw while the lock is held, so the lock is never released and the container thread returns to its pool still owning it.",
    "requiredAction": "Upgrade com.vaadin:vaadin-server to version 8.32.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xfv2-cqh5-2wc4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-110803"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137058",
    "cveID": "CVE-2026-137058",
    "slug": "cve-2026-137058",
    "vendor": "npm",
    "product": "cron-parser",
    "name": "cron-parser: Unbounded cron field expansion causes heap exhaustion (DoS) in `CronExpressionParser.parse()`",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "A crafted cron expression whose single field repeats a wildcard-list token (,,*,…) makes CronExpressionParser.parse() expand that field, at parse time, into an array of ~30 elements per input byte (~240× memory at 8 bytes/element), with no length or element cap.",
    "requiredAction": "Upgrade cron-parser to version 5.10.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r9w7-75q6-r884"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137058"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-92543",
    "cveID": "CVE-2026-92543",
    "slug": "cve-2026-92543",
    "vendor": "Go",
    "product": "moby (v2) · moby",
    "name": "Docker Engine insecure-registry fallback via malicious DNS responses",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 7.6,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "Docker Engine classifies a registry hostname as insecure using a DNS check that matches if any resolved address is insecure. loadInsecureRegistries() injects 127.0.0.0/8 and ::1/128 as insecure CIDRs by default. isCIDRMatch resolves all of the hostname's addresses and returns true if a single address is in the insecure CIDR list.",
    "requiredAction": "Upgrade moby (v2) · moby to version 2.0.0-beta.25 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7cfq-22r6-qp73"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-92543"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139877",
    "cveID": "CVE-2026-139877",
    "slug": "cve-2026-139877",
    "vendor": "npm",
    "product": "mysql2",
    "name": "mysql2: SQL injection under the server's NO_BACKSLASH_ESCAPES SQL mode",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "When a MySQL server runs with the NO_BACKSLASH_ESCAPES SQL mode, mysql2's client-side escaping is unsafe and values passed to connection.query() are vulnerable to SQL injection - including through the standard parameterised connection.query('… WHERE x = ?', [value]) pattern that is relied on as safe. - Root cause: mysql2 escapes a single quote as \\' regardless of SQL mode.",
    "requiredAction": "Upgrade mysql2 to version 3.25.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f763-mv98-7rv9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139877"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59182",
    "cveID": "CVE-2026-59182",
    "slug": "cve-2026-59182",
    "vendor": "Go",
    "product": "shellhub · shellhub-io",
    "name": "ShellHub passes untrusted environment variables into SSH sessions",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-454",
    "ransomware": false,
    "description": "ShellHub SSH server is vulnerable to environment variable injection attacks, allowing authenticated users to set dangerous environment variables that can expose sensitive system information and potentially compromise security.",
    "requiredAction": "Upgrade shellhub · shellhub-io to version 0.26.0-rc.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-22pj-m7g6-rh43"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59182"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2024-52808",
    "cveID": "CVE-2024-52808",
    "slug": "cve-2024-52808",
    "vendor": "Go",
    "product": "minder · mindersec",
    "name": "Minder emails have HTML injection through organization names",
    "dateAdded": "2026-12-21",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "Issue: Details of following issue where attackers are able to inject HTML into the organization field at Steps to reproduce: Register at Inject the organization with fake login HTML payload. Open the victim's test email, HTML will be rendered. <img width=\"977\" alt=\"Screenshot 2024-08-20 at 2 39 31 AM\" src=\" Fake login page in the email template. FIX: please encode and validate input fields.",
    "requiredAction": "Upgrade minder · mindersec to version 0.0.73 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v4w4-w6jm-frqw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-52808"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-136173",
    "cveID": "CVE-2026-136173",
    "slug": "cve-2026-136173",
    "vendor": "Java (Maven)",
    "product": "com.vaadin:vaadin",
    "name": "Cross-Site Scripting in Vaadin Icon via an SVG Loaded Through the src Property",
    "dateAdded": "2026-12-18",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Cross-site scripting in Vaadin Icon. <vaadin-icon src> fetches an SVG and renders its markup with Lit unsafeSVG without sanitization, so SVG event-handler attributes execute script in the application origin when the application binds src to attacker-influenced data. Flow SvgIcon (src constructors, setSrc) reaches the same sink. Full advisory and mitigation:",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4j9p-q6f9-vmwg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-136173"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-120350",
    "cveID": "CVE-2026-120350",
    "slug": "cve-2026-120350",
    "vendor": "npm",
    "product": "@vaadin/rich-text-editor",
    "name": "Vaadin Rich Text Editor video embeds enable stored cross-site scripting",
    "dateAdded": "2026-12-18",
    "dueDate": "",
    "cvss": 5.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "The Vaadin Rich Text Editor exports a video embed without escaping its value and then parses the resulting HTML into live DOM, so a crafted embed runs script in the browser of anyone who opens the content.",
    "requiredAction": "Upgrade @vaadin/rich-text-editor to version 25.2.17 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-25pm-c39m-65gr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120350"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-110737",
    "cveID": "CVE-2026-110737",
    "slug": "cve-2026-110737",
    "vendor": "Java (Maven)",
    "product": "com.vaadin:vaadin",
    "name": "Vaadin Flow push endpoint permits cross-origin reads",
    "dateAdded": "2026-12-18",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-346",
    "ransomware": false,
    "description": "The push endpoint of a Vaadin application that uses server push reflects the request Origin into the Access-Control-Allow-Origin response header and allows credentials, because Flow configures Atmosphere with DROP_ACCESS_CONTROL_ALLOW_ORIGIN_HEADER set to false and its CorsInterceptor then echoes whatever Origin the request carries.",
    "requiredAction": "Upgrade com.vaadin:vaadin to version 14.14.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gw7g-m6j7-48mw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-110737"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-34583",
    "cveID": "CVE-2026-34583",
    "slug": "cve-2026-34583",
    "vendor": "npm",
    "product": "terriajs-server",
    "name": "TerriaJS Server allows server-side request forgery through incomplete reserved IP filtering",
    "dateAdded": "2026-12-18",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "The blacklistedAddresses array does not include all reserved and special-purpose IPv4 and IPv6 ranges. This allows direct-IP SSRF to certain non-global address spaces. The current blacklist includes common private ranges but omits several important blocks.",
    "requiredAction": "Upgrade terriajs-server to version 5.0.0-alpha.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r86g-382c-jjp2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-34583"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-91860",
    "cveID": "CVE-2026-91860",
    "slug": "cve-2026-91860",
    "vendor": "Java (Maven)",
    "product": "com.vaadin:vaadin",
    "name": "Prototype pollution in Vaadin Charts and Component Base deep merge helpers",
    "dateAdded": "2026-12-18",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-1321",
    "ransomware": false,
    "description": "A prototype pollution vulnerability exists in the deep merge helpers of Vaadin Charts and Vaadin Component Base. Merging an object the application does not control into a chart configuration or into a component's i18n property writes onto Object.prototype, making the injected properties visible to every object in the running application.",
    "requiredAction": "Upgrade com.vaadin:vaadin to version 23.6.14 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gwfx-7pfc-xg68"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-91860"
      }
    ],
    "source": "GITHUB"
  }
];
