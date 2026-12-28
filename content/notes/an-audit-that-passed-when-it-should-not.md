---
title: An audit that passed when it should not
date: 2026-12-27
summary: A firewall check looked right and still let an extra SSH rule through.
draft: false
---

## The check

The control asked two questions: is the approved source address in a rule, and is any SSH rule open to anywhere?

## The gap

Add a second allow rule for some other specific address and both answers stay reassuring. The approved source is still there, and nothing says "Anywhere". The audit passes while an unapproved network can reach SSH.

## The fix

Turn the question around. Do not look for the good rule; reject every rule that matches it and require that nothing is left:

```yaml
passed: >-
  {{ source | length > 0
     and rules | length > 0
     and rules | reject('search', ' ' ~ (source | regex_escape) ~ '( |$)') | list | length == 0 }}
```

An unset source now fails too, and the pattern is anchored so `10.0.0.1` cannot match `10.0.0.10`.

## The habit

Test a security check with the thing it is meant to catch. A check that has only ever seen a good server has not been tested.
