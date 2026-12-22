export const GITHUB_ADVISORIES = [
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
  },
  {
    "cve": "CVE-2026-93547",
    "cveID": "CVE-2026-93547",
    "slug": "cve-2026-93547",
    "vendor": "Java (Maven)",
    "product": "com.vaadin:vaadin",
    "name": "Vaadin Spreadsheet allows unauthorized cell comment modification on protected sheets",
    "dateAdded": "2026-12-18",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-285",
    "ransomware": false,
    "description": "A missing authorization check in the Vaadin Spreadsheet component allows an authenticated user of an application that renders a spreadsheet to add or replace cell comments on a sheet that has protection enabled, including on cells that are locked. Writing a comment to a cell that does not exist yet also creates the row and the cell.",
    "requiredAction": "Upgrade com.vaadin:vaadin to version 23.6.14 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7574-87vg-px7c"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-93547"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-61657",
    "cveID": "CVE-2026-61657",
    "slug": "cve-2026-61657",
    "vendor": "Java (Maven)",
    "product": "io.github.ndsev:zserio-runtime",
    "name": "zserio-runtime: Denial of service via unchecked variable-size array preallocation",
    "dateAdded": "2026-12-18",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-789",
    "ransomware": false,
    "description": "The fix for GHSA-cwq5-8pvq-j65j shipped in zserio-runtime 2.18.1 is incomplete. The new bounds check in Array.read() is gated on arrayTraits.isBitSizeOfConstant(), which returns false for variable-size element types including strings and complex structs.",
    "requiredAction": "Upgrade io.github.ndsev:zserio-runtime to version 2.18.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m257-f4fp-gr9f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-61657"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-w2xj-4v44-6rqr",
    "cveID": "GHSA-w2xj-4v44-6rqr",
    "slug": "ghsa-w2xj-4v44-6rqr",
    "vendor": "Actions",
    "product": "getplumber/plumber",
    "name": "plumber: Remote Code Execution and Arbitrary File Read from Untrusted Repositories",
    "dateAdded": "2026-12-18",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "plumber analyze runs the binary named by the gitleaksPath field of .plumber.yaml, and .plumber.yaml is read from the repository being analyzed. When plumber scans an untrusted branch, that file and any file committed next to it are controlled by the attacker. An attacker can set gitleaksPath to an executable they committed to the repository, and plumber will run it.",
    "requiredAction": "Upgrade getplumber/plumber to version 0.3.87 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w2xj-4v44-6rqr"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-fv8q-rwj8-2c55",
    "cveID": "GHSA-fv8q-rwj8-2c55",
    "slug": "ghsa-fv8q-rwj8-2c55",
    "vendor": "Java (Maven)",
    "product": "io.openremote:openremote-manager",
    "name": "OpenRemote: Cross-Realm Syslog Information Disclosure",
    "dateAdded": "2026-12-18",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "The SyslogResource REST endpoint at GET /api/{realm}/syslog/event uses the weaker READ_RULES_ROLE (read:rules) for access control instead of the READ_LOGS_ROLE used by the equivalent WebSocket subscription. More critically, the underlying SyslogService.getEvents() method (line 203) builds a JPA query with only time, level, and category filters — no realm filtering.",
    "requiredAction": "Upgrade io.openremote:openremote-manager to version 1.26.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fv8q-rwj8-2c55"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-5948-5q78-cvg6",
    "cveID": "GHSA-5948-5q78-cvg6",
    "slug": "ghsa-5948-5q78-cvg6",
    "vendor": "Pip",
    "product": "pretalx",
    "name": "pretalx: Stored Cross-Site Scripting in Organiser Backend",
    "dateAdded": "2026-12-18",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Several stored cross-site scripting (XSS) issues let one pretalx user execute JavaScript in the browser of another user viewing the organiser backend. They fall into two classes by who can attack:",
    "requiredAction": "Upgrade pretalx to version 2026.2.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5948-5q78-cvg6"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59872",
    "cveID": "CVE-2026-59872",
    "slug": "cve-2026-59872",
    "vendor": "Composer",
    "product": "baserproject/basercms",
    "name": "baserCMS Admin API SQL injection via unvalidated query conditions",
    "dateAdded": "2026-12-17",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "- baserCMS 5.2.x (confirmed on latest 5.2.x branch as of 2026-05) - Likely affects all 5.x versions UploaderFilesService::createAdminIndexConditions() accepts a raw conditions array from user-supplied query parameters and passes it directly to CakePHP's Query::where() without any allowlist validation or escaping.",
    "requiredAction": "Upgrade baserproject/basercms to version 5.2.10 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w8m6-r35w-9xrq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59872"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-143945",
    "cveID": "CVE-2026-143945",
    "slug": "cve-2026-143945",
    "vendor": "npm",
    "product": "node",
    "name": "Node.js: V8's JSON parser has a use-after-free",
    "dateAdded": "2026-12-17",
    "dueDate": "",
    "cvss": 9.8,
    "severity": "Critical",
    "cwe": "CWE-416",
    "ransomware": false,
    "description": "A use-after-free in the JSON parser of V8, the JavaScript engine bundled with Node.js, lets malformed input corrupt process memory.",
    "requiredAction": "Upgrade node to version 26.15.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x786-6gw9-p85p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-143945"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-68540",
    "cveID": "CVE-2026-68540",
    "slug": "cve-2026-68540",
    "vendor": "Rust (Cargo)",
    "product": "fulgur",
    "name": "fulgur denial of service via quadratic style processing",
    "dateAdded": "2026-12-17",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "fulgur converts untrusted HTML/CSS into PDF, commonly on a server that processes input supplied by many tenants. In versions from 0.6.0 up to (but not including) the patched release, resolving the containing block for absolutely-positioned ::before / ::after pseudo-elements walked positioned ancestors and, at each match plus the body fallback, invoked the full visual-style extractor...",
    "requiredAction": "Upgrade fulgur to version 0.33.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v8x5-rchq-jr47"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-68540"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-fr98-mjq9-7jmj",
    "cveID": "GHSA-fr98-mjq9-7jmj",
    "slug": "ghsa-fr98-mjq9-7jmj",
    "vendor": "Composer",
    "product": "wwbn/avideo",
    "name": "AVideo: SSRF in encoder URL fetch after incomplete fix",
    "dateAdded": "2026-12-17",
    "dueDate": "",
    "cvss": 6.4,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "AVideo's encoder download-by-URL flow was hardened for SSRF (CVE-2026-27732 -> CVE-2026-39370) by adding an unconditional isSSRFSafeURL() check and a DNS-pinned, per-redirect-validated fetch (ssrfPinnedFetchToFile). However, a fallback added in the same hardening retries the fetch without the DNS pin when the pinned attempt fails.",
    "requiredAction": "Upgrade wwbn/avideo to version 29.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fr98-mjq9-7jmj"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-rhpm-4qpj-gpx6",
    "cveID": "GHSA-rhpm-4qpj-gpx6",
    "slug": "ghsa-rhpm-4qpj-gpx6",
    "vendor": "Composer",
    "product": "j0k3r/graby",
    "name": "Graby: Stored cross-site scripting via ineffective HTML sanitization",
    "dateAdded": "2026-12-17",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Graby::cleanupXss() (src/Graby.php:1038-1048) configures htmLawed with 'deny_attribute' => 'style srcdoc' (space-separated). htmLawed's config parser splits deny_attribute on commas only, after first stripping all whitespace. So this value collapses into the single, non-matching token 'stylesrcdoc'. Neither style nor srcdoc is ever added to htmLawed's deny-list.",
    "requiredAction": "Upgrade j0k3r/graby to version 2.5.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rhpm-4qpj-gpx6"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59719",
    "cveID": "CVE-2026-59719",
    "slug": "cve-2026-59719",
    "vendor": "Pip",
    "product": "vllm",
    "name": "vllm: Oversized images can exhaust server memory and disrupt service",
    "dateAdded": "2026-12-16",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-409",
    "ransomware": false,
    "description": "The vLLM multimodal image loader can exhaust server memory when it decodes an image with excessive dimensions. Deployments that accept user-supplied images are affected.",
    "requiredAction": "Upgrade vllm to version 0.25.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v267-gpq6-pvhv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59719"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59718",
    "cveID": "CVE-2026-59718",
    "slug": "cve-2026-59718",
    "vendor": "Pip",
    "product": "vllm",
    "name": "vllm explicit truncation-side handling can cause excessive tokenizer resource consumption",
    "dateAdded": "2026-12-16",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "An explicit prompt truncation side can cause the vLLM frontend to tokenize more text than the configured context requires.",
    "requiredAction": "Upgrade vllm to version 0.25.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-984c-w4rc-mv87"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59718"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69209",
    "cveID": "CVE-2026-69209",
    "slug": "cve-2026-69209",
    "vendor": "Java (Maven)",
    "product": "org.http4s:http4s-ember-core_2.12",
    "name": "http4s: Unbounded WebSocket message buffering enables denial of service",
    "dateAdded": "2026-12-16",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Two related WebSocket buffering defects allow a client that completes the handshake to exhaust server memory: - Defragmentation accumulates fragments into an unbounded accumulator. - The frame transcoder accepts any declared length up to Int.MaxValue Unauthenticated (post-handshake) remote denial of service via memory exhaustion on any server exposing a WebSocket endpoint.",
    "requiredAction": "Upgrade org.http4s:http4s-ember-core_2.12 to version 0.23.35 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jrxx-w2m8-5hf5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69209"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-6jjj-57g2-ph6c",
    "cveID": "GHSA-6jjj-57g2-ph6c",
    "slug": "ghsa-6jjj-57g2-ph6c",
    "vendor": "Go",
    "product": "go.qbee.io/transport",
    "name": "go.qbee.io/transport: Symlink-chain path traversal in TAR extraction",
    "dateAdded": "2026-12-15",
    "dueDate": "",
    "cvss": 6,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "go.qbee.io/transport contains an incomplete fix for the symlink-chain path traversal issue previously tracked as GHSA-f9m7-vc86-p6jj / CVE-2026-55828. While the patch in v1.26.25 successfully blocked the final-symlink overwrite variant, it remained possible to bypass this validation by utilizing an intermediate symlink path component during directory and file extraction.",
    "requiredAction": "Upgrade go.qbee.io/transport to version 1.26.27 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6jjj-57g2-ph6c"
      }
    ],
    "source": "GITHUB"
  }
];
