---
title: A hyphen that replaced an encryption key
date: 2026-12-27
summary: A hyphen inside a Compose error message made docker stack deploy swap a real secret for junk, with no warning.
draft: false
---

## What happened

The Infisical service in my Swarm stack kept restarting. Its log said the encryption key was 12 bytes long, but it needs 32. The `.env` file held a correct 44-character key.

## Where it went

The stack file guarded the variable with a helpful message:

```yaml
ENCRYPTION_KEY: ${ENCRYPTION_KEY:?run scripts/init-env.sh first}
```

`docker stack config` showed the rendered value: `env.sh first`. The hyphen in `init-env.sh` had been read as the "use this default" operator, so everything after it replaced the value, even though the variable was set.

## Reproduce it

Seen with Docker 29.10.2:

```bash
cat > t.yml <<'YAML'
services:
  a:
    image: alpine
    environment:
      B: ${SET_VAR:?run init-env.sh}
YAML
SET_VAR=realvalue docker stack config -c t.yml   # B: env.sh
```

`docker compose config` handles the same file correctly, which is why testing with Compose alone would not catch it.

## Fix

Keep the message free of hyphens: `${ENCRYPTION_KEY:?missing}`.

## What to take from it

Render the config before deploying, and test with the same tool that deploys. A secret that is silently wrong is worse than one that is missing.
