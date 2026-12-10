export const GITHUB_ADVISORIES = [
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
  },
  {
    "cve": "CVE-2026-133291",
    "cveID": "CVE-2026-133291",
    "slug": "cve-2026-133291",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-133291 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. MVC XML formatter registration can mishandle validation of System.Xml.Linq.XObject and System.Xml.XmlNode graphs, allowing crafted requests to consume excessive resources.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cxwx-m655-xx65"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133291"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-126835",
    "cveID": "CVE-2026-126835",
    "slug": "cve-2026-126835",
    "vendor": "npm",
    "product": "mongodb",
    "name": "MongoDB Node.js Driver: OIDC ENVIRONMENT confusion bypasses ALLOWED_HOSTS and leaks human-callback bearer tokens",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-923",
    "ransomware": false,
    "description": "Node.js applications that accept connection strings from less trusted sources (e.g., the user) may share bearer tokens with the domain specified in the connection string, even if that domain is not allowed to receive these tokens. When constructing a MongoClient, a Node.js application may provide both an OIDC_CALLBACK (or OIDC_HUMAN_CALLBACK) and an ENVIRONMENT.",
    "requiredAction": "Upgrade mongodb to version 7.9.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c5cf-gf4q-92vj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-126835"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133296",
    "cveID": "CVE-2026-133296",
    "slug": "cve-2026-133296",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-133296 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. Kestrel request-body minimum data rate enforcement for HTTP/2 and HTTP/3 can be evaded by slow streams on a connection, allowing a denial of service.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c5hg-8685-jpp7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133296"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133298",
    "cveID": "CVE-2026-133298",
    "slug": "cve-2026-133298",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-133298 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. MVC model binding of collection indexes that differ only by case can consume excessive resources and cause a denial of service.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c35g-x539-955v"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133298"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133292",
    "cveID": "CVE-2026-133292",
    "slug": "cve-2026-133292",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.Mvc.Formatters.Json",
    "name": "Microsoft Security Advisory CVE-2026-133292 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. Newtonsoft.Json-based MVC input deserialization continues after the maximum number of model state errors is reached, allowing crafted requests to consume excessive CPU.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.Mvc.Formatters.Json to version 2.3.15 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ffhp-5cmr-mj35"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133292"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133285",
    "cveID": "CVE-2026-133285",
    "slug": "cve-2026-133285",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.NETCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-133285 - .NET Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-130",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components. Crafted size metadata for a stored ZIP archive entry can bypass length checks and cause a denial of service.",
    "requiredAction": "Upgrade Microsoft.NETCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v6gj-8rrw-2vg5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133285"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-128145",
    "cveID": "CVE-2026-128145",
    "slug": "cve-2026-128145",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.NETCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-128145 - .NET Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components. Validating crafted JSON or CBOR input can consume excessive CPU, allowing an unauthenticated attacker to cause a denial of service.",
    "requiredAction": "Upgrade Microsoft.NETCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jhxf-6qff-p2jg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-128145"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133299",
    "cveID": "CVE-2026-133299",
    "slug": "cve-2026-133299",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-133299 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-833",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. SignalR WebSocket transport may not complete connection input after a non-graceful close, leaving resources held and allowing a denial of service.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-47mj-p88x-hjwc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133299"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133302",
    "cveID": "CVE-2026-133302",
    "slug": "cve-2026-133302",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-133302 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. Blazor component output caching can under-account cached content size, allowing memory exhaustion and a denial of service.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 11.0.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vq9m-jrff-ch65"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133302"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-136568",
    "cveID": "CVE-2026-136568",
    "slug": "cve-2026-136568",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-136568 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. Quadratic error accumulation during ASP.NET Core validation can be triggered with crafted input to consume excessive CPU and cause a denial of service.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rqwp-67g9-2w53"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-136568"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133297",
    "cveID": "CVE-2026-133297",
    "slug": "cve-2026-133297",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-133297 - ASP.NET Core Information Disclosure Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-362",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. A race condition in Blazor Server render-buffer handling can disclose data from another user's circuit.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-33rp-vg57-m8mm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133297"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-136581",
    "cveID": "CVE-2026-136581",
    "slug": "cve-2026-136581",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-136581 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. Insufficient bounds checking in ASP.NET Core Identity passkey attestation and assertion processing can allow an authenticated attacker to consume excessive resources.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-47j5-f64q-w7xc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-136581"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133293",
    "cveID": "CVE-2026-133293",
    "slug": "cve-2026-133293",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.NETCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-133293 - .NET Remote Code Execution Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-416",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components. Reusing a SocketAsyncEventArgs instance after SendPacketsAsync can leave stale buffer pointers, which can allow an attacker to execute code over a network.",
    "requiredAction": "Upgrade Microsoft.NETCore.App.Runtime.win-arm64 to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f3q6-ghr7-mw27"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133293"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133287",
    "cveID": "CVE-2026-133287",
    "slug": "cve-2026-133287",
    "vendor": ".NET (NuGet)",
    "product": "System.Net.Http.WinHttpHandler",
    "name": "Microsoft Security Advisory CVE-2026-133287 - .NET Information Disclosure Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-522",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components. WinHttpHandler can send default credentials to a different server after following a redirect, disclosing credentials.",
    "requiredAction": "Upgrade System.Net.Http.WinHttpHandler to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8965-ccpx-x224"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133287"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-136572",
    "cveID": "CVE-2026-136572",
    "slug": "cve-2026-136572",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-136572 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. Blazor static server-side rendering client validation can retain unbounded data for attacker-controlled field names, allowing memory exhaustion.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 11.0.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xvjv-g278-r2pg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-136572"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-136580",
    "cveID": "CVE-2026-136580",
    "slug": "cve-2026-136580",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.App.Runtime.win-arm64",
    "name": "Microsoft Security Advisory CVE-2026-136580 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-416",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. SignalR connections hosted in IIS in-process can be disrupted by an attacker, causing a denial of service.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.App.Runtime.win-arm64 to version 11.0.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7r29-2rcm-vc52"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-136580"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133295",
    "cveID": "CVE-2026-133295",
    "slug": "cve-2026-133295",
    "vendor": ".NET (NuGet)",
    "product": "Microsoft.AspNetCore.Grpc.JsonTranscoding",
    "name": "Microsoft Security Advisory CVE-2026-133295 - ASP.NET Core Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in ASP.NET Core. This advisory provides guidance on updating affected applications and components. gRPC JSON transcoding processing of crafted Any values can allocate excessive memory and cause a denial of service.",
    "requiredAction": "Upgrade Microsoft.AspNetCore.Grpc.JsonTranscoding to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r8j6-g85r-97q8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133295"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-133286",
    "cveID": "CVE-2026-133286",
    "slug": "cve-2026-133286",
    "vendor": ".NET (NuGet)",
    "product": "System.Security.Cryptography.Cose",
    "name": "Microsoft Security Advisory CVE-2026-133286 - .NET Denial of Service Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Microsoft is releasing this security advisory to provide information about a vulnerability in .NET. This advisory provides guidance on updating affected applications and components. Hash flooding through crafted COSE_Sign1 header labels can consume excessive CPU and cause a denial of service.",
    "requiredAction": "Upgrade System.Security.Cryptography.Cose to version 10.0.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8r59-977p-9r4v"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-133286"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144411",
    "cveID": "CVE-2026-144411",
    "slug": "cve-2026-144411",
    "vendor": "Pip",
    "product": "hermes-agent",
    "name": "Hermes Agent Messaging gateway: any allowed chat user could run host shell commands through /goal gate add",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "On a messaging gateway, any chat user allowed to talk to the agent could run shell commands as the Hermes process by adding a goal quality gate. /goal gate add <command> stored the sender's command, and the goal loop later ran it with shell=True in the gateway process itself, outside the configured terminal backend. No admin entry and no approval was needed.",
    "requiredAction": "Upgrade hermes-agent to version 0.21.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8hwc-9vw4-p6q9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144411"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141401",
    "cveID": "CVE-2026-141401",
    "slug": "cve-2026-141401",
    "vendor": "npm",
    "product": "css-what",
    "name": "css-what accepts and re-emits raw CSS structural delimiters in selectors (scope-escape / CSS injection in consumers)",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-116",
    "ransomware": false,
    "description": "Applications that parse untrusted selectors with css-what and then put them into a stylesheet are affected. The parser accepts raw rule delimiters in names, and stringify() removes necessary escapes from names containing those characters. An attacker can use the resulting CSS to change rules outside the intended selector scope. >= 3.0.0, <= 8.0.0, except the empty 6.2.0 package.",
    "requiredAction": "Upgrade css-what to version 8.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4x64-245j-54h4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141401"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141400",
    "cveID": "CVE-2026-141400",
    "slug": "cve-2026-141400",
    "vendor": "npm",
    "product": "css-what",
    "name": "css-what: Deeply nested selectors overflow the parser call stack",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-674",
    "ransomware": false,
    "description": "Applications that pass untrusted selectors to css-what's parse() are affected. parse() handled each nested selector-valued pseudo-class, such as :is(), :not(), :has() or :where(), with a recursive call.",
    "requiredAction": "Upgrade css-what to version 8.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2xp8-p559-r942"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141400"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141399",
    "cveID": "CVE-2026-141399",
    "slug": "cve-2026-141399",
    "vendor": "npm",
    "product": "css-what",
    "name": "css-what: Serializing deeply nested selector ASTs exhausts the call stack",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-674",
    "ransomware": false,
    "description": "Applications that serialize selector ASTs built from untrusted input with css-what's stringify(), for example stringify(parse(selector)), are affected. In css-what 8.0.0, stringify() recursively processed nested selector-valued pseudo-classes and could throw a RangeError even when parse() successfully returned an AST. Catching parse errors therefore does not protect the serialization step.",
    "requiredAction": "Upgrade css-what to version 8.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9j36-46c5-8qff"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141399"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141398",
    "cveID": "CVE-2026-141398",
    "slug": "cve-2026-141398",
    "vendor": "Composer",
    "product": "nesbot/carbon",
    "name": "Carbon: isoFormat() and translatedFormat() take quadratic time in the length of the format string",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Carbon::isoFormat() walks the format with mb_substr($format, $i, 1), copies the remainder of the format with mb_substr($format, $i) for every character, and splices the output of every unit token and macro-format back into $format. Each of those steps is linear in the format length, so the method is quadratic in the number of tokens, with a large constant from mb_* on UTF-8.",
    "requiredAction": "Upgrade nesbot/carbon to version 3.15.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2v85-79j8-g549"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141398"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140253",
    "cveID": "CVE-2026-140253",
    "slug": "cve-2026-140253",
    "vendor": "Composer",
    "product": "nesbot/carbon",
    "name": "Carbon: CarbonInterval::fromString() takes quadratic time in the number of parts (CPU exhaustion from a long duration string)",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "CarbonInterval::fromString() consumes the parts of the duration string with while (... = array_shift($parts)). array_shift() re-indexes the whole list on every call, so parsing n parts costs O(n²). A user-supplied duration of 240 KB (\"1s 1s 1s …\") takes about 4.3 s and 1 MB takes about 95 s on PHP 8.5, with no error and linear memory.",
    "requiredAction": "Upgrade nesbot/carbon to version 3.15.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5m4p-gmwq-gpww"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140253"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140117",
    "cveID": "CVE-2026-140117",
    "slug": "cve-2026-140117",
    "vendor": "Pip",
    "product": "open-webui",
    "name": "Open WebUI: Attacker-chosen notes and prompts created in a signed-in user's account via a crafted link",
    "dateAdded": "2026-12-10",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-352",
    "ransomware": false,
    "description": "Open WebUI performed state-changing actions from URL query parameters as soon as a page loaded. A signed-in user who opened a link from another site had a note created in their account, or an attacker-chosen prompt submitted as them, without any further interaction. The missing control was confirmation: nothing separated a deep link the user chose to follow from one an attacker handed them.",
    "requiredAction": "Upgrade open-webui to version 0.12.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vmv4-587g-282m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140117"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137194",
    "cveID": "CVE-2026-137194",
    "slug": "cve-2026-137194",
    "vendor": "npm",
    "product": "protobufjs",
    "name": "protobufjs: Unbounded recursion in Any.fromObject conversion",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-674",
    "ransomware": false,
    "description": "Affected versions of protobufjs did not apply a recursion limit when converting plain objects through the google.protobuf.Any fromObject wrapper. A @type resolving to google.protobuf.Any itself could repeatedly re-enter the wrapper until the JavaScript call stack was exhausted. This affects reflected/runtime Any.fromObject conversion.",
    "requiredAction": "Upgrade protobufjs to version 8.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vr58-973w-rrxh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137194"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137193",
    "cveID": "CVE-2026-137193",
    "slug": "cve-2026-137193",
    "vendor": "npm",
    "product": "protobufjs",
    "name": "protobufjs: Malformed protobuf input can be decoded across field and message boundaries",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-130",
    "ransomware": false,
    "description": "Affected versions of protobufjs did not consistently stop decoding at the active boundary of a field or nested message. Malformed nested messages, map entries, packed fields, groups, or unknown fields could therefore consume bytes belonging to following fields or outer messages, provided those bytes remained within the overall input buffer.",
    "requiredAction": "Upgrade protobufjs to version 8.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-85hq-9rm8-3w8q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137193"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137192",
    "cveID": "CVE-2026-137192",
    "slug": "cve-2026-137192",
    "vendor": "npm",
    "product": "protobufjs",
    "name": "protobufjs: Denial of service from oversized integer literals in ProtoJSON and Text Format",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Affected versions of protobufjs did not bound the length of textual integer values before passing them to the native BigInt constructor. A crafted ProtoJSON or Text Format message containing an oversized integer value or map key could therefore consume disproportionate CPU time during parsing. This affects the optional ext/protojson and ext/textformat extensions.",
    "requiredAction": "Upgrade protobufjs to version 8.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v773-3wx6-qc35"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137192"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142597",
    "cveID": "CVE-2026-142597",
    "slug": "cve-2026-142597",
    "vendor": "npm",
    "product": "mongoose",
    "name": "Mongoose: sanitizeProjection does not strip projection expressions, allowing field values to be read under other keys",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-754",
    "ransomware": false,
    "description": "Mongoose's sanitizeProjection option is meant to make untrusted query projections safe by converting projection values to numbers. In Mongoose 5.13 through 7.x it only converted values that were strings. Projection values that are objects or arrays are aggregation expressions in MongoDB 4.4+, and they were passed to MongoDB unchanged.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5554-xpxf-j3jr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142597"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-129294",
    "cveID": "CVE-2026-129294",
    "slug": "cve-2026-129294",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.community:gs-ogcapi-styles",
    "name": "GeoServer: Two Chained Flaws → Unauthenticated Style Planting + Stored XSS Against Admin (GeoServer OGC API Styles + Web Admin)",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 8.3,
    "severity": "High",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "The OGC API Styles community module provides create, update and delete operations for styles. These operations were available without any authorization, so an unauthenticated user could add a new style, overwrite any global style, or remove any global style, including styles used by published layers. The equivalent REST API operations (/rest/styles) are restricted to administrators.",
    "requiredAction": "Upgrade org.geoserver.community:gs-ogcapi-styles to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-65mr-5frw-93xf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129294"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-129293",
    "cveID": "CVE-2026-129293",
    "slug": "cve-2026-129293",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.web:gs-web-wms",
    "name": "GeoServer: Stored XSS via style name in style editor Layer Preview",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 8.4,
    "severity": "High",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "The web administration style editor renders the style name into inline JavaScript when the \"Layer Preview\" tab is selected. The style name was not escaped, so a style whose name contains JavaScript executed that JavaScript in the browser of the administrator viewing it. This is part of core GeoServer and present on every installation.",
    "requiredAction": "Upgrade org.geoserver.web:gs-web-wms to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3xvw-cfcr-v3h7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129293"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-129245",
    "cveID": "CVE-2026-129245",
    "slug": "cve-2026-129245",
    "vendor": "Java (Maven)",
    "product": "org.geoserver:gs-main",
    "name": "GeoServer: Unauthenticated remote command execution via WFS stored query chain",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 9.2,
    "severity": "Critical",
    "cwe": "CWE-209",
    "ransomware": false,
    "description": "The remember-me cookie is signed with a key, together with the user name, expiry and stored password digest. This key was read from security/config.xml in the data directory, and the release data directory ships with the key geoserver, which most installations never change.",
    "requiredAction": "Upgrade org.geoserver:gs-main to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hgm3-wq4h-8vvq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129245"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-129244",
    "cveID": "CVE-2026-129244",
    "slug": "cve-2026-129244",
    "vendor": "Java (Maven)",
    "product": "org.geoserver:gs-wfs-core",
    "name": "GeoServer: WFS stored query exception discloses data directory path",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-209",
    "ransomware": false,
    "description": "A WFS stored query request with an overlong id returned an exception report containing the absolute data directory path. This was reported as step 1 of an unauthenticated remote command execution chain, see GHSA-hgm3-wq4h-8vvq. An unauthenticated user learns the absolute data directory path.",
    "requiredAction": "Upgrade org.geoserver:gs-wfs-core to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4v26-c537-jvxc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129244"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-129242",
    "cveID": "CVE-2026-129242",
    "slug": "cve-2026-129242",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.security:gs-sec-jdbc",
    "name": "GeoServer: Deserialization in JDBC user and role services allows administrator code execution",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-502",
    "ransomware": false,
    "description": "The JDBC user group and role services read user and role property values with ResultSet.getObject(). An administrator could configure a service backed by an uploaded HSQLDB database whose property values are serialized Java objects. These were deserialized when users or roles were loaded, executing code.",
    "requiredAction": "Upgrade org.geoserver.security:gs-sec-jdbc to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9wf2-fcgq-vxhq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129242"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-129311",
    "cveID": "CVE-2026-129311",
    "slug": "cve-2026-129311",
    "vendor": "npm",
    "product": "@enclave-vm/core",
    "name": "Enclave: Sandbox escape through host-realm functions behind the membrane in @enclave-vm/core",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-693",
    "ransomware": false,
    "description": "In the default configuration (double VM, validation and transformation on, no custom globals) a script could obtain a function object of the host realm. The host realm is the only one in which code can be generated from strings, so from such a function a script reaches a working Function constructor and runs code in the process that runs the enclave.",
    "requiredAction": "Upgrade @enclave-vm/core to version 2.19.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7h2h-f5h3-mjg5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129311"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-129310",
    "cveID": "CVE-2026-129310",
    "slug": "cve-2026-129310",
    "vendor": "npm",
    "product": "@enclave-vm/core",
    "name": "Enclave: The host process can crash on Node.js 24 when scripts are run repeatedly with @enclave-vm/core",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-1395",
    "ransomware": false,
    "description": "On Node.js 24 the host process can crash with a segmentation fault while scripts are executed, without any hostile script. V8 13.x has a defect in the entry into baseline-compiled code that is reused in a new context, and running scripts repeatedly in fresh contexts, which is what the enclave does, is that pattern.",
    "requiredAction": "Upgrade @enclave-vm/core to version 2.19.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j3v4-xfqw-7r96"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129310"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-126195",
    "cveID": "CVE-2026-126195",
    "slug": "cve-2026-126195",
    "vendor": "Pip",
    "product": "ray",
    "name": "Ray Data read_numpy deserialization of untrusted data via hardcoded allow_pickle=True",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 8,
    "severity": "High",
    "cwe": "CWE-502",
    "ransomware": false,
    "description": "Ray is a distributed computing framework for AI and Python workloads. In Ray versions prior to 2.57.0, the NumpyDatasource used by the public ray.data.read_numpy() API calls numpy.load() with allow_pickle=True unconditionally on file contents, causing Python pickle streams embedded in object-dtype .npy files to be deserialized and executed.",
    "requiredAction": "Upgrade ray to version 2.57.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3pfc-79r8-p8r7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-126195"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-120709",
    "cveID": "CVE-2026-120709",
    "slug": "cve-2026-120709",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.extension:gs-printing",
    "name": "MapFish Print: Unauthenticated SSRF and File Read via mapfish-print Legends Icon URL",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 4,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "The GeoServer printing extension (mapfish-print) allowed an unauthenticated print request to supply legend icon URLs that were fetched without checking the hosts: allowlist in the print config.yaml. This allowed server-side requests to arbitrary hosts and reading local image files with file:// URLs. Only print layouts containing a !legends block are affected.",
    "requiredAction": "Upgrade org.geoserver.extension:gs-printing to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9vfc-p7x6-xxwh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120709"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-120708",
    "cveID": "CVE-2026-120708",
    "slug": "cve-2026-120708",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.community:gs-acl-plugin-accessmanager",
    "name": "GeoServer ACL Module Access Restriction Bypass via Spoofed Source IP",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "The ACL community module provides fine-grained access control for GeoServer, deciding whether a request is allowed based on users, roles, services, layers, source IP addresses, and other conditions. The module supports source-IP rules, such as allowing only a specific internal address or subnet to access a given layer.",
    "requiredAction": "Upgrade org.geoserver.community:gs-acl-plugin-accessmanager to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9j5h-q8xc-hppq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120708"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-120707",
    "cveID": "CVE-2026-120707",
    "slug": "cve-2026-120707",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.extension:gs-geofence",
    "name": "GeoServer GeoFence Access Control Bypass via Spoofed Source IP",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "GeoFence is an official GeoServer extension that provides fine-grained access control for layers, services, and workspaces. GeoFence supports source-IP-based access control rules, such as allowing only a specific internal address to access a given layer. However, when processing requests, GeoFence trusted the user-supplied X-Forwarded-For header as the source IP.",
    "requiredAction": "Upgrade org.geoserver.extension:gs-geofence to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-37mm-jp7f-64jp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120707"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-120706",
    "cveID": "CVE-2026-120706",
    "slug": "cve-2026-120706",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.extension:gs-wps-core",
    "name": "GeoServer: Unauthenticated SSRF and Arbitrary File Read via WPS Inline VRT to Native GDAL",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-73",
    "ransomware": false,
    "description": "The WPS GeoTIFF input decoder wrote inline raster input to a temporary file, and offered it to every registered raster format to find a reader. When the GDAL extension and native GDAL are installed, this includes GDAL formats, which identify files by content.",
    "requiredAction": "Upgrade org.geoserver.extension:gs-wps-core to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5v3x-f56f-2xm8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120706"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-120704",
    "cveID": "CVE-2026-120704",
    "slug": "cve-2026-120704",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.security:gs-sec-jdbc",
    "name": "GeoServer: Remote Code Execution via SQLite JDBC Extension Loading in GeoServer JDBC Security Configuration",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "GeoServer's JDBC user/group service, role service and authentication provider accepted an administrator supplied JDBC connection URL and DML/DDL property file paths without validation.",
    "requiredAction": "Upgrade org.geoserver.security:gs-sec-jdbc to version 2.27.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wc3v-48j7-xf57"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120704"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-120703",
    "cveID": "CVE-2026-120703",
    "slug": "cve-2026-120703",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.community.jwt-headers:gs-jwt-headers",
    "name": "GeoServer JWT Headers Module Allows Low-Privilege Users to Forge Roles and Escalate to Administrator",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.6,
    "severity": "High",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "The JWT Headers community module identifies users and roles from JWT or JSON information in request headers. When configured with separate user identity and roles headers, the module validated the identity JWT (signature, expiration and audience), but trusted the roles header without the same validation.",
    "requiredAction": "Upgrade org.geoserver.community.jwt-headers:gs-jwt-headers to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vv34-hm2r-7h59"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120703"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-120702",
    "cveID": "CVE-2026-120702",
    "slug": "cve-2026-120702",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.csw:gs-csw-core",
    "name": "GeoServer Raw Data Can Still Be Directly Downloaded After Raw Data Download Is Disabled",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "The CSW extension DirectDownload operation can be disabled globally or per layer. When disabled, the download link was removed from CSW records, but a DirectDownload request for the layer still worked. A user able to access a file based raster layer can download its original raster files even when the administrator has disabled DirectDownload for that layer.",
    "requiredAction": "Upgrade org.geoserver.csw:gs-csw-core to version 3.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8w5h-q76f-7mc7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120702"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-120701",
    "cveID": "CVE-2026-120701",
    "slug": "cve-2026-120701",
    "vendor": "Java (Maven)",
    "product": "org.geoserver.extension:gs-wps-download",
    "name": "GeoServer: Unauthenticated SSRF via WPS `gs:DownloadMap` (`wps-download` extension)",
    "dateAdded": "2026-12-09",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "GeoServer's wps-download extension provides the gs:DownloadMap and gs:DownloadAnimation processes, used to build a composite map image from a list of layers. Layers can reference the local WMS, or a remote WMS server by giving the process a Capabilities URL. The Capabilities URL was fetched directly, with no restriction enforced.",
    "requiredAction": "Upgrade org.geoserver.extension:gs-wps-download to version 2.27.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3x82-qq72-g4p3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-120701"
      }
    ],
    "source": "GITHUB"
  },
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
  }
];
