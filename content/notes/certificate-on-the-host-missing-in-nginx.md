---
title: The certificate is on the server, but NGINX cannot find it
date: 2026-12-28
summary: Certbot reports success and the container still fails to load the file. Symlinks and mounts are the first places to look.
draft: false
---

## The symptom

Certbot had issued the certificate on the host. NGINX, running in a container, stopped with a `BIO_new_file` error saying the file did not exist.

## Why this can happen

The files under `/etc/letsencrypt/live/` are symlinks into `../../archive/`. Mount only the `live` folder and the container gets links that point nowhere.

## What to check

```
docker exec <container> ls -lL /etc/letsencrypt/live/example.com/
```

- Mount the whole of `/etc/letsencrypt`, read only.
- Match the paths in the NGINX config to the paths inside the container.
- In Swarm, a bind mount reads the node the task runs on. The certificate has to be there.

## The part people forget

Renewal replaces the files, but NGINX keeps the old certificate until it reloads. Add a deploy hook that reloads it, and watch the expiry date from outside the server.
