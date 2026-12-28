---
title: Alerting that survives the server it watches
date: 2026-12-27
summary: Prometheus on one server cannot report that server's death, so a second alarm has to live outside it.
draft: false
---

## The blind spot

Prometheus, Alertmanager and the application can share one machine. That is cheap and simple, and when the machine stops responding the alerting stops with it. Silence looks the same as health.

## Two layers

- **Inside:** Prometheus fires when a scrape target is down for a minute, or disk use stays above 70% for two minutes.
- **Outside:** a CloudWatch alarm on the EC2 status check publishes to SNS, which emails. It does not depend on anything running on the server.

## Test both

Stop the application container and wait for the `InstanceDown` email. Fill the disk and wait for the disk warning. An alert that has never fired is an assumption.

## What I would add

An external check of the public endpoint, so a healthy server with a broken route is noticed too.
