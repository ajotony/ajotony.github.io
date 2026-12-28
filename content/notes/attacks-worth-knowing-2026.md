---
title: Attacks and vulnerabilities worth knowing about, 2026
date: 2026-12-28
summary: A poisoned CI action, a kernel flaw that hands out root, and fixes for NGINX, PostgreSQL and runc. What each one teaches.
draft: false
---

These are public events, checked against their advisories on 28 December 2026. I am writing about them as lessons, not as incidents I handled.

## March: a trusted CI action turned against its users

Attackers moved 76 of 77 version tags of [`trivy-action`](https://github.com/aquasecurity/trivy/security/advisories/GHSA-69fq-xp46-6x23), a popular security scanner for GitHub Actions, onto code that stole pipeline secrets.

A tag can be moved. Pin actions to a full commit SHA, give each job only the permissions it needs, and if a bad version ran, rotate every secret it could reach.

## April: Copy Fail, a local user becomes root

[CVE-2026-31431](https://www.ncsc.gov.ie/pdfs/2605010207_CVE-2026-31431.pdf) affected mainstream Linux kernels going back to 2017. Containers share the host's kernel, so the fix is on the host, and it needs the new kernel to be running.

## May: a heap overflow in NGINX rewrite rules

[CVE-2026-42945](https://ubuntu.com/security/CVE-2026-42945) needs a particular pattern of `rewrite` directives. It can crash a worker and, in some conditions, run code. Check the configuration as well as the version.

## November: 52 PostgreSQL vulnerabilities in one release

Versions 18.7, 17.12, 16.16, 15.20 and 14.25 fixed [52 CVEs](https://www.postgresql.org/support/security/), several allowing code execution. A database login should not be treated as harmless. That release was also the last for PostgreSQL 14.

## November and December: NGINX again

[Releases on 18 November and 9 December](https://nginx.org/news.html) fixed more memory safety bugs, in HTTP/2, HTTP/3, TLS and elsewhere. Being patched last month does not mean being patched now.

## December: runc and shared volumes

[CVE-2026-151720](https://github.com/opencontainers/runc/security/advisories/GHSA-xvf6-j2xc-68w3) lets a container read and write host files under specific conditions. They involve a mount option that Podman, CRI-O and Buildah can use, and Docker and containerd do not. Read the conditions before deciding how urgent a headline is.
