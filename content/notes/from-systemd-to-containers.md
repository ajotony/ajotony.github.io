---
title: What changes when a systemd service becomes a container
date: 2026-12-28
summary: Moving releases to containers cut deployment from about an hour to minutes. These are the habits that have to move with the application.
draft: false
---

## Ordering is no longer promised

A unit file can say `After=postgresql.service`. `docker stack deploy` ignores `depends_on`, so the application has to wait for its database and retry.

## Stopping is a signal to process one

Docker sends `SIGTERM` to the first process, waits, then kills it. If a shell script is that process, the application may never hear the request. Use `exec` at the end of an entry script.

## Logs go to standard output

A log file inside a container disappears with the container. Write to standard output and let the platform collect and rotate it.

## Nothing written inside survives

Uploads, database files and certificates belong in volumes or mounts, chosen on purpose.

## Running is not the same as healthy

`systemctl is-active` had the same limit. A health check that asks the application a real question is worth the extra lines.

## A release has a name

Tag each image with a version and never reuse the tag. "What is running?" then has one answer.
