---
title: When the API changes under your workers
date: 2026-12-28
summary: Background jobs that had been working began failing with HTTP 400 after a vendor upgraded its platform.
draft: false
---

## What happened

Celery tasks calling an external service started failing with status 400. The service had been upgraded and now expected a different API version.

## The fix

I set the version variable to 2.1 and redeployed the affected services.

## What makes this kind of fault hard

- The queue still accepts work, so the application can look healthy from outside.
- A 400 says the request itself is wrong. Retrying the same request only adds load.
- "We did not change anything" sends people looking in the wrong place.

## What I would check first next time

- The response body, which often names the problem better than the status code.
- The vendor's change notes and maintenance notices.
- That the version lives in configuration, so changing it needs no code release.
- An alert on the share of failed tasks, so a user is not the one who finds out.
