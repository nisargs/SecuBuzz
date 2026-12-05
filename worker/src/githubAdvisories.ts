export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-140229",
    "cveID": "CVE-2026-140229",
    "slug": "cve-2026-140229",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Denial of service via unbounded memory allocation bypassing maxDecompressionRatio",
    "dateAdded": "2026-12-05",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "The maxDecompressionRatio guard tar added for GHSA-23hp-3jrh-7fpw is evaluated after node zlib has already materialized the inflated output, so it observes an allocation rather than bounding one. A remote, unauthenticated party who can hand tar.t()/tar.x() an archive can deny service with 65,608 bytes, at stock settings.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9239-v992-p74f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140229"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145366",
    "cveID": "CVE-2026-145366",
    "slug": "cve-2026-145366",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: Workload identity impersonation via a mis-encoded SAN when using an external certificate signer",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "A URI SAN is a context-specific, primitive GeneralName with tag number 6 (identifier octet 0x86). ExtractIDsFromSAN (san.go) matched on the tag number alone, ignoring the ASN.1 class and the constructed bit, and an unmapped tag fell through to a DNS identity.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261202212950-4c5fb90c6cb8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jjv7-h974-mjch"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145366"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145367",
    "cveID": "CVE-2026-145367",
    "slug": "cve-2026-145367",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: ztunnel does not enforce AuthorizationPolicy trust domain restrictions",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 6.8,
    "severity": "Medium",
    "cwe": "CWE-636",
    "ransomware": false,
    "description": "In ambient mode, istiod does not correctly convert the trustDomains and notTrustDomains source fields, or the source.trustDomain condition, of an AuthorizationPolicy into the policy that ztunnel enforces. As a result, a DENY rule that relies on them can have no effect, and an ALLOW rule that combines them with other source fields can admit callers that it is meant to exclude.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261202191158-a07a301441fc or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2crx-44xc-8wq7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145367"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145371",
    "cveID": "CVE-2026-145371",
    "slug": "cve-2026-145371",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: istiod crash (DoS) via an endpointless DNS ServiceEntry attached to a waypoint",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-476",
    "ransomware": false,
    "description": "In ambient mode, a DNS or DNS_ROUND_ROBIN ServiceEntry that is enrolled in a waypoint but resolves to no endpoints makes istiod panic with a nil pointer dereference while generating the waypoint's inbound clusters.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261203004151-e22a6713da06 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g435-phf9-7g5m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145371"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145368",
    "cveID": "CVE-2026-145368",
    "slug": "cve-2026-145368",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: istiod crash (DoS) on an xDS NACK for an unsubscribed resource type",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-476",
    "ransomware": false,
    "description": "A discovery request with error_detail set (an xDS NACK) for a resource type the stream never subscribed to makes istiod dereference a nil pointer and exit. Both the state-of-the-world and delta ADS paths are affected. The plaintext xDS port 15010 requires no authentication, so any workload that can reach istiod can crash the control plane, and repeating the request keeps it down.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261203004201-f36614deb086 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r567-vfff-9c27"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145368"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145372",
    "cveID": "CVE-2026-145372",
    "slug": "cve-2026-145372",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "istiod crash-loop (DoS) via the gateway-name pod label when Gateway API is disabled",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-476",
    "ransomware": false,
    "description": "When Kubernetes Gateway API support is disabled (PILOT_ENABLE_GATEWAY_API=false), istiod can be made to panic with a nil pointer dereference through either of two paths: 1. adding the gateway.networking.k8s.io/gateway-name label to an injected workload pod (panic while generating the pod's inbound listeners), or 2.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261203004201-f36614deb086 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vwc3-94w5-r373"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145372"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145369",
    "cveID": "CVE-2026-145369",
    "slug": "cve-2026-145369",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio Gateway can bypass strict gateway merging via internal annotations",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 6.4,
    "severity": "Medium",
    "cwe": "CWE-807",
    "ransomware": false,
    "description": "Istio validation rejects the internal annotations internal.istio.io/parent-namespace and internal.istio.io/parents when users set them, but it does not reject internal.istio.io/gateway-semantics and internal.istio.io/service-account-name.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261202224500-02f27003a69d or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-94hp-7c48-x2x3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145369"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145370",
    "cveID": "CVE-2026-145370",
    "slug": "cve-2026-145370",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: Control-plane DoS via unbounded JWKS fetch in `RequestAuthentication`",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "istiod's JWKS resolver reads remote JWKS and OpenID discovery HTTP responses with no size limit. A principal able to create or update a RequestAuthentication can point jwksUri (or issuer, for OpenID discovery) at an endpoint that returns an arbitrarily large response, causing istiod to buffer the entire body in memory and be OOMKilled.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261202224451-323fcd3afbb9 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7vw6-2xxx-fch6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145370"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144342",
    "cveID": "CVE-2026-144342",
    "slug": "cve-2026-144342",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Read-only local account can stall strict lock acquisition on Windows",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "On Windows, a local account with read access to a shared strict-lock claims directory can delay a later StrictSoftFileLock acquisition beyond its timeout. This requires an aged private record left by an interrupted acquisition. The observed effect was a delayed acquisition. Confirmed affected: = 4.2.12. Upgrade to 4.3.0. Windows acquisitions now validate private records and leave them in place.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jcqr-c9r9-vgjh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144342"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144338",
    "cveID": "CVE-2026-144338",
    "slug": "cve-2026-144338",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Shared-directory entries delay read-write locks beyond timeout",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "On POSIX, another account with write access to the parent directory of a SQLite lock database can make ReadWriteLock initialization and acquisition run past their requested timeout, even when the lock is free. AsyncReadWriteLock constructs the same backend on the event-loop thread, so a slow initialization can also delay other tasks. Confirmed affected: = 4.2.12. Upgrade to 4.3.0.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5qxg-3g64-7g62"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144338"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144334",
    "cveID": "CVE-2026-144334",
    "slug": "cve-2026-144334",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Planted Windows path prevents private soft-lock recovery",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-427",
    "ransomware": false,
    "description": "On Windows, a local account allowed to create drive-root directories can influence the owner identity recorded by SoftFileLock and MarkerSoftFileLock, including for locks in a private directory. If the holder dies, later processes can mistake the dead owner's marker for a remote hold and leave the lock unavailable. Confirmed affected: = 4.2.12. Upgrade to 4.3.0.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fmp2-7mgr-gp5h"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144334"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144341",
    "cveID": "CVE-2026-144341",
    "slug": "cve-2026-144341",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Readable database oplock delays async cancellation on Windows",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-834",
    "ransomware": false,
    "description": "On Windows, another local account with read access to a SQLite lock database can delay cancellation of an AsyncReadWriteLock acquisition. The task and application shutdown can wait past the task deadline, up to the lock's own timeout. Older databases and deliberately shared databases may grant the necessary access. Confirmed affected: = 4.2.12. Upgrade to 4.3.0.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x9cq-qqfm-8972"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144341"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144382",
    "cveID": "CVE-2026-144382",
    "slug": "cve-2026-144382",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Linux overflow UID can admit attacker-owned lock trees",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-283",
    "ransomware": false,
    "description": "A Linux user namespace can report the same overflow UID for unrelated host accounts. When the namespace shares a sticky lock directory with the host, SoftReadWriteLock can accept another account's protocol tree as trusted and admit a reader while a writer holds the lock. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7mx6-8qvh-pvc4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144382"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144381",
    "cveID": "CVE-2026-144381",
    "slug": "cve-2026-144381",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Strict soft lock can chmod unrelated directory",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-732",
    "ransomware": false,
    "description": "In a group-writable directory without the sticky bit, StrictSoftFileLock can mistake an unrelated directory owned by the locking account for its coordination directory. It can change that directory's permissions and create a claims directory inside it, disrupting access for other users. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gqj6-5294-r46r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144381"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144353",
    "cveID": "CVE-2026-144353",
    "slug": "cve-2026-144353",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: ReadWriteLock can delete a private file from a leftover SQLite journal",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-73",
    "ransomware": false,
    "description": "A ReadWriteLock database can retain an untrusted SQLite journal after its directory changes from shared to private. Opening the database can delete an unrelated file that the locking account has permission to read and remove. Changing directory permissions does not remove existing journals. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hjx8-83j4-9x3q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144353"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144386",
    "cveID": "CVE-2026-144386",
    "slug": "cve-2026-144386",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftReadWriteLock heartbeat overwrites victim-owned files after inode reuse",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "A SoftReadWriteLock heartbeat can overwrite the beginning of an unrelated file with holder-record data. This requires a shared directory where another account can rename entries and a filesystem that reuses inode numbers. The overwrite was confirmed on ext4. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x3f4-g3q6-f985"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144386"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144351",
    "cveID": "CVE-2026-144351",
    "slug": "cve-2026-144351",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftFileLock recovery can admit two holders through a foreign-owned record",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "During stale-marker recovery, SoftFileLock can admit two holders if another account can create entries in a shared sticky lock directory. This requires a POSIX filesystem that supports atomic name exchange. An affected caller can enter a critical section while its peer still holds the lock. Versions 4.2.1 through 4.2.12 are affected. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-69rv-9gxw-r2jh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144351"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144350",
    "cveID": "CVE-2026-144350",
    "slug": "cve-2026-144350",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftFileLock recovery can admit two holders through a live break name",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-345",
    "ransomware": false,
    "description": "On POSIX filesystems with atomic name exchange, SoftFileLock can misidentify an active recovery record as abandoned. If another local account can create markers in the shared sticky lock directory, racing recoveries can let two holders enter the same critical section. Versions 4.2.1 through 4.2.12 are affected. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gvhc-qmqx-22pq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144350"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144385",
    "cveID": "CVE-2026-144385",
    "slug": "cve-2026-144385",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: ReadWriteLock write holds overlap after WAL header race",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "Two ReadWriteLock callers can both enter write critical sections if another account can modify their shared SQLite lock database. The overlap can occur when the database changes to write-ahead logging (WAL) while acquisition is waiting. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vggp-mrgc-7g8j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144385"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144387",
    "cveID": "CVE-2026-144387",
    "slug": "cve-2026-144387",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftReadWriteLock timeout overrun on growing generation log",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-835",
    "ransomware": false,
    "description": "An account with write access to a SoftReadWriteLock generation directory can keep an acquisition scanning beyond its timeout and consume CPU. The overrun was confirmed during write acquisition. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later. Each generation scan now has a work limit so acquisition can check its deadline between scans.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j77v-qg7h-37qr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144387"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144352",
    "cveID": "CVE-2026-144352",
    "slug": "cve-2026-144352",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: ReadWriteLock write holds overlap on read-only SQLite header",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-413",
    "ransomware": false,
    "description": "Two ReadWriteLock callers can both acquire a write lock if the shared SQLite database advertises a write format that SQLite treats as read-only. Another account needs write access to the lock database. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later. The lock rejects an unsupported SQLite write format before granting a hold.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v72p-9mx4-gh3c"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144352"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144384",
    "cveID": "CVE-2026-144384",
    "slug": "cve-2026-144384",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Soft locks admit overlapping holders with a foreign procfs mount",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-667",
    "ransomware": false,
    "description": "On Linux, a soft lock can mistake a live holder for a stale one when the locking processes see a /proc mount from a different PID namespace. If the same numeric PID identifies an unrelated process in that namespace, changes to that process can allow two holders into the protected section at the same time. The confirmed affected release is filelock 4.2.12.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h4mc-mqxc-5vrm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144384"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144389",
    "cveID": "CVE-2026-144389",
    "slug": "cve-2026-144389",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Windows read-handle oplock holds stale soft-lock recovery past timeout",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-412",
    "ransomware": false,
    "description": "On Windows, a local account with read access to a stale soft-lock marker can delay recovery beyond the caller’s acquisition timeout. This affects SoftFileLock, MarkerSoftFileLock and SoftFileLease when another process holds a read-handle opportunistic lock on the stale marker. The confirmed affected release is filelock 4.2.12. Upgrade to 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6hxh-7x44-pwfg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144389"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144388",
    "cveID": "CVE-2026-144388",
    "slug": "cve-2026-144388",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Temporary-directory exhaustion can expose files through strict lock publication",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-59",
    "ransomware": false,
    "description": "On Unix, temporary-directory exhaustion during filelock import can disable a safeguard in StrictSoftFileLock publication. A local account with rename access to entries in a shared, non-sticky lock directory can gain read access to a file on the same filesystem. The confirmed case involved a world-readable file whose enclosing directory prevented access.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8f2v-28m2-26xx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144388"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144392",
    "cveID": "CVE-2026-144392",
    "slug": "cve-2026-144392",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Read-only oplock can hold strict lock acquisition past its timeout",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-412",
    "ransomware": false,
    "description": "On Windows, a local account with read access to an idle StrictSoftFileLock sentinel can delay acquisition beyond the requested timeout. A Windows opportunistic lock (oplock) on the sentinel can keep the caller’s thread waiting inside the operating system, including during a nonblocking acquisition. The confirmed affected release is filelock 4.2.12. Upgrade to 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f37p-fqrx-f498"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144392"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144391",
    "cveID": "CVE-2026-144391",
    "slug": "cve-2026-144391",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Writable strict sentinel can admit a soft lock beside its holder",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-732",
    "ransomware": false,
    "description": "On POSIX, a new StrictSoftFileLock sentinel can inherit group or other write permission. An account with that access can change the sentinel so that a SoftFileLock client enters the protected section while the strict lock remains held. This affects applications sharing a path between strict and legacy soft locks. The confirmed affected release is filelock 4.2.12. Upgrade to 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q5j8-xrw5-8mhf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144391"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144383",
    "cveID": "CVE-2026-144383",
    "slug": "cve-2026-144383",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Failed async release can unlock under a later holder",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-460",
    "ransomware": false,
    "description": "An async lock can lose mutual exclusion after executor submission raises during release. A thread pool may already have queued the release. If the application reuses the same lock instance, that release can run during a later hold and allow another process to enter. On Linux, a local account sharing the application’s process and thread quota could trigger the submission failure.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8gxc-gmm5-cjc4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144383"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144393",
    "cveID": "CVE-2026-144393",
    "slug": "cve-2026-144393",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftReadWriteLock admits overlapping writers through a moved writable tree",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-283",
    "ransomware": false,
    "description": "On POSIX, SoftReadWriteLock can accept a protocol directory whose owner it trusts but whose permissions allow another account to write. In a shared sticky lock location, an account with control over such a directory can cause two processes to hold write locks concurrently without a compromise notification. The confirmed affected release is filelock 4.2.12. Upgrade to 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jw9g-h6rh-jp8v"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144393"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144403",
    "cveID": "CVE-2026-144403",
    "slug": "cve-2026-144403",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Mixed strict and soft locks can overlap after foreign sentinel removal",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-283",
    "ransomware": false,
    "description": "On POSIX, a StrictSoftFileLock holder and a soft-lock client using the same path could both enter their critical sections if another account owned the sentinel in a shared sticky directory. This compromises mutual exclusion during a mixed-client migration. The report established overlapping holds. Confirmed affected: = 4.2.12. Upgrade to 4.3.0.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6w8w-m5rc-xhvp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144403"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144394",
    "cveID": "CVE-2026-144394",
    "slug": "cve-2026-144394",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftReadWriteLock admits overlapping writers after directory inode reuse",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.2,
    "severity": "Low",
    "cwe": "CWE-283",
    "ransomware": false,
    "description": "On Linux, two processes can both hold a SoftReadWriteLock write lock after its protocol directory is removed while a lock instance remains alive. This requires another account able to replace directories in the shared location and filesystem reuse of a previously trusted inode number. The overlap was confirmed on ext4, without a compromise notification.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fff3-xpx8-wvvv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144394"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144395",
    "cveID": "CVE-2026-144395",
    "slug": "cve-2026-144395",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: ReadWriteLock can overwrite victim-owned files through a directory swap",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 4.4,
    "severity": "Medium",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "On POSIX, another account with rename access in a shared, non-sticky lock directory can redirect a SQLite-backed ReadWriteLock operation to a file writable by the locking process. A cross-account overwrite was confirmed on Linux. The affected setup also required a victim-owned directory that the other account could previously read. The confirmed affected release is filelock 4.2.12.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-22wc-j8c9-7gxg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144395"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144404",
    "cveID": "CVE-2026-144404",
    "slug": "cve-2026-144404",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Read-only handles can strand strict lock claims on Windows",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-755",
    "ransomware": false,
    "description": "On Windows, a process with read access to strict-lock claims can cause StrictSoftFileLock.release() to fail. A published claim can continue blocking later acquisitions after the reader closes its handle. The handle behavior was confirmed on Windows 11. The confirmed affected release is filelock 4.2.12. Upgrade to 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qhq2-c99f-cqjv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144404"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144405",
    "cveID": "CVE-2026-144405",
    "slug": "cve-2026-144405",
    "vendor": "Pip",
    "product": "filelock",
    "name": "FileLock on Unix lets two processes hold one lock after another user removes the lock file",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-667",
    "ransomware": false,
    "description": "On Unix, FileLock locks a regular file that already exists at the lock path, including one another local account created. Under a sticky directory such as /tmp that account owns the file and may remove it while a process holds the lock. The next process to acquire the lock creates and locks a new file at the same path, so two processes hold the same exclusive lock.",
    "requiredAction": "Upgrade filelock to version 4.2.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-386w-3w6q-9c53"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144405"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144406",
    "cveID": "CVE-2026-144406",
    "slug": "cve-2026-144406",
    "vendor": "npm",
    "product": "vue-i18n",
    "name": "Vue I18n: escapeParameter sanitizer leaves elements open, so a translation can change how the rest of an SSR page is parsed",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "When escapeParameter is enabled (escapeParameterHtml in the Legacy API), Vue I18n sanitizes the translated HTML with sanitizeTranslatedHtml(). The sanitizer reads tags in the same way as the HTML tokenizer, but it does not follow how elements open and close. An element that a translation leaves open, or an end tag that closes an element outside the translation, stays in the result.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-786j-gfwp-vhm5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144406"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144408",
    "cveID": "CVE-2026-144408",
    "slug": "cve-2026-144408",
    "vendor": "npm",
    "product": "vue-i18n",
    "name": "Vue I18n: sanitizeTranslatedHtml bypass via unterminated attribute values",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "When escapeParameter is enabled (escapeParameterHtml in the Legacy API), Vue I18n passes the translated string through sanitizeTranslatedHtml(). The sanitizer disables javascript: URLs by rewriting them to about:blank — but only for attributes it can recognize.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9qc3-h48f-7h96"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144408"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145239",
    "cveID": "CVE-2026-145239",
    "slug": "cve-2026-145239",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: AuthorizationPolicy ipBlocks, notIpBlocks and source.ip not enforced on waypoints and sidecar HBONE inbound",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 5.6,
    "severity": "Medium",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "AuthorizationPolicy source.ipBlocks, source.notIpBlocks and the source.ip condition on ambient waypoints, and on sidecars receiving HBONE traffic, match the Envoy internal listener address, not the client IP. DENY rules on ipBlocks fail open, notIpBlocks rules match every request. CUSTOM rules on ipBlocks skip the external authorizer.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261104183325-d9fa8b0cb2f6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9gqj-583v-mpqp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145239"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145236",
    "cveID": "CVE-2026-145236",
    "slug": "cve-2026-145236",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: AuthorizationPolicy conditions on request.headers[:authority] are bypassed by changing the host case",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-178",
    "ransomware": false,
    "description": "An AuthorizationPolicy when condition on request.headers[:authority] (or request.headers[host]) is matched case-sensitively, so a request with a differently-cased host bypasses it.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261107225437-4f9c89717ca8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7m6f-j3gp-2r53"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145236"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145240",
    "cveID": "CVE-2026-145240",
    "slug": "cve-2026-145240",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: Sidecar TPROXY mode: mTLS/AuthorizationPolicy bypass via stale conntrack entry",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-288",
    "ransomware": false,
    "description": "Istio TPROXY mode: mTLS/AuthorizationPolicy bypass via conntrack ESTABLISHED fast path on ephemeral port reuse",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261107053927-dd6f272a9f0d or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cxwg-46mx-q8hf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145240"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145238",
    "cveID": "CVE-2026-145238",
    "slug": "cve-2026-145238",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: istiod crash (DoS) via istio.io/debug XDS request with a malformed resource name",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-476",
    "ransomware": false,
    "description": "Any workload with a mesh identity can crash istiod with a single istio.io/debug XDS request whose resource name fails URL parsing, and istiod crash-loops while the request is repeated.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261106204328-1c37c1e13cf2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-635j-qv98-9275"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145238"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144412",
    "cveID": "CVE-2026-144412",
    "slug": "cve-2026-144412",
    "vendor": "Rust (Cargo)",
    "product": "gotatun",
    "name": "GotaTun: Oversized UDP datagram can stop default Windows Device reception",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-755",
    "ransomware": false,
    "description": "An unauthenticated sender able to deliver a UDP datagram larger than 4096 bytes to a Windows Device using the built-in transport without windows-gro can stop inbound processing for all peers on that Device. Source inspection indicates that the outage lasts until the application rebuilds the connection. A native Windows loopback test reproduced the receive error.",
    "requiredAction": "Upgrade gotatun to version 0.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fc57-wfhg-7c2w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144412"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144417",
    "cveID": "CVE-2026-144417",
    "slug": "cve-2026-144417",
    "vendor": "Java (Maven)",
    "product": "org.jeecgframework.jimureport:jimureport-spring-boot4-starter",
    "name": "JimuReport password-less shares expose unauthenticated SQL injection in /jmreport/qurestSql",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "The dataset-preview endpoint POST /jmreport/qurestSql substitutes request parameters into the dataset SQL (jimu_report_db.db_dyn_sql, e.g. select * from rep_demo_order_product where order_fk_id = '${orderId}') using raw string replacement — no binding, no escaping — in current jimureport 2.5.2 (latest release, 2026-09-08). This is the same defective substitution class as CVE-2023-1454.",
    "requiredAction": "Upgrade org.jeecgframework.jimureport:jimureport-spring-boot4-starter to version 2.5.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cxjx-4v5m-2vfx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144417"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145364",
    "cveID": "CVE-2026-145364",
    "slug": "cve-2026-145364",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: Ambient mode mTLS bypass via PeerAuthentication bug",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-693",
    "ransomware": false,
    "description": "A boolean operator-precedence bug in convertPeerAuthentication() (pilot/pkg/serviceregistry/ambient/authorization.go) makes Istio ambient mode silently drop per-port STRICT mTLS enforcement. The mesh-level check is missing the \"workload-level policy is unset\" guard, so the port is wrongly treated as already covered by the mesh-wide STRICT policy.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261106211527-30de921835cb or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rr2c-p22p-6r9r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145364"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144293",
    "cveID": "CVE-2026-144293",
    "slug": "cve-2026-144293",
    "vendor": "RubyGems",
    "product": "websocket-driver",
    "name": "websocket-driver: Excessive memory use caused by draft-75/76 buffering",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "A server running websocket-driver can be made to buffer data in excess of max_length and potentially run out of memory by a client sending a non-terminated stream of message data.",
    "requiredAction": "Upgrade websocket-driver to version 0.9.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q3c8-h5pg-2836"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144293"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144294",
    "cveID": "CVE-2026-144294",
    "slug": "cve-2026-144294",
    "vendor": "RubyGems",
    "product": "websocket-driver",
    "name": "websocket-driver: Memory exhaustion triggered by client continuing to send message data after the server sent a Close frame",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "A WebSocket server built using websocket-driver can be made to buffer data from the client beyond the limit set by max_length, if it attempts to close the socket but the client ignores this request and continues to send data on a half-open socket.",
    "requiredAction": "Upgrade websocket-driver to version 0.9.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xr87-hm5c-qpwp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144294"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144303",
    "cveID": "CVE-2026-144303",
    "slug": "cve-2026-144303",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Server crash triggered by client sending message data in the same TCP chunk as request headers",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "A WebSocket server implemented using websocket-driver can be made to crash by a remote client sending WebSocket message data in the TCP chunk as its handshake request headers.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mxfr-rg9v-vp3c"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144303"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144302",
    "cveID": "CVE-2026-144302",
    "slug": "cve-2026-144302",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Memory exhaustion triggered by client continuing to send message data after the server sent a Close frame",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "A WebSocket server built using websocket-driver can be made to buffer data from the client beyond the limit set by maxLength, if it attempts to close the socket but the client ignores this request and continues to send data on a half-open socket.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pgmr-8h6h-x8vv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144302"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144306",
    "cveID": "CVE-2026-144306",
    "slug": "cve-2026-144306",
    "vendor": "npm",
    "product": "engine.io",
    "name": "Socket.IO: Engine.IO DoS via memory exhaustion",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "A Denial-of-Service (DoS) vulnerability exists in Engine.IO server due to unbounded chunk buffering when processing polling POST requests. This vulnerability primarily affects direct connections to the Engine.IO server (without a reverse proxy), as most reverse proxies (Nginx, HAProxy, Apache) will concatenate chunks before forwarding them to the backend.",
    "requiredAction": "Upgrade engine.io to version 6.6.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c8pq-854x-25q2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144306"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141514",
    "cveID": "CVE-2026-141514",
    "slug": "cve-2026-141514",
    "vendor": "npm",
    "product": "minimatch",
    "name": "minimatch: Proto Key Bypasses Cache-Key Weighting in minimatch's Shared Matcher Cache",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-1321",
    "ransomware": false,
    "description": "minimatch's module-global matcher cache can be poisoned by a proto key in the options object passed to minimatch(). optionsKey() scores that key the same as no options at all, while copyOptions()'s bare for...in loop re-parents its copy onto the attacker's prototype instead of copying it as an own property — one caller doing this is enough to flip the cached matcher's case-sensitivity for every...",
    "requiredAction": "Upgrade minimatch to version 11.0.10 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3924-r96c-gp9w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141514"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141548",
    "cveID": "CVE-2026-141548",
    "slug": "cve-2026-141548",
    "vendor": "Pip",
    "product": "pymonocypher",
    "name": "pymonocypher: argon2i_32 can overflow the heap on 32-bit builds when nb_blocks >= 2**22 (work area size wraps)",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-190",
    "ransomware": false,
    "description": "On builds where size_t is 32 bits, argon2i_32() computes the size of the Argon2 work area as nb_blocks * 1024 in size_t, and the product wraps for nb_blocks >= 222. malloc is then asked for a much smaller buffer (8 KiB for nb_blocks = 222 + 8), while crypto_argon2() still fills about nb_blocks blocks of 1 KiB (it rounds the count down to a multiple of 4).",
    "requiredAction": "Upgrade pymonocypher to version 4.0.3.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q7gf-2v9f-xq2p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141548"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141557",
    "cveID": "CVE-2026-141557",
    "slug": "cve-2026-141557",
    "vendor": "Pip",
    "product": "potato-annotation",
    "name": "Potato: SSRF protection in /api/web_agent/proxy can be bypassed with a redirect or a backslash in the URL",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "When a task config uses the web_agent_trace or web_agent_recorder display type, Potato registers a web proxy at /api/web_agent/proxy/<url> for logged-in annotators. The proxy is meant to refuse private and loopback addresses, and it does return 403 for Two kinds of input get past that check, and the proxy returns the internal response to the caller: 1.",
    "requiredAction": "Upgrade potato-annotation to version 2.14.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hh7f-fmp2-c679"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141557"
      }
    ],
    "source": "GITHUB"
  }
];
