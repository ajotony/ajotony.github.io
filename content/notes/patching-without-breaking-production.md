---
title: Patching without breaking production
date: 2026-12-28
summary: A fix is only real once the patched code is running. A routine for getting there without a second incident.
draft: false
---

## Know what is running

Keep a list of servers, packages and images with their versions. An advisory is only useful if you can say in minutes whether it applies.

## Sort by exposure

Ask three things: is it reachable from outside, is it being exploited, and does the configuration meet the conditions? Those decide whether it is tonight or this week.

## Read your distribution's advisory

Distributions often backport a fix and keep the old version number. Ubuntu 24.04 fixed the May NGINX flaw in `1.24.0-2ubuntu7.8`, which looks old next to the upstream release.

```
apt list --upgradable
apt-cache policy nginx
cat /var/run/reboot-required
uname -r
```

## Move it through the environments

Development, then UAT, then staging, then production. Before production, have console access and a backup you know you can restore.

## Finish the job

- A new kernel does nothing until the server reboots.
- Patching the host does not patch what is inside an image. Rebuild on a fixed base and redeploy.
- Check the version that is running, not only the one installed.
- Read the release notes. PostgreSQL's November update asked some users to reindex, and to take a new full backup if they use its incremental backups.

## Write it down

What was patched, when, on which servers, and what was deferred and why.
