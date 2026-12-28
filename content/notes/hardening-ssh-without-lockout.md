---
title: Hardening SSH without locking yourself out
date: 2026-12-27
summary: The order of checks that lets Ansible turn off password login on a remote server safely.
draft: false
---

## The risk

Turning off password login on a server you only reach over SSH is a one-way door if your key is not actually installed.

## The order that matters

1. Read the admin user's `authorized_keys`. If it is empty, stop. Passwords stay on.
2. Make sure `/run/sshd` exists. With socket-activated SSH it may not, and `sshd -t` needs it.
3. Write the settings as a drop-in file and keep a backup of the old one.
4. Validate with `sshd -t`, then read the effective settings with `sshd -T`.
5. If either check fails, restore the previous drop-in and do not reload.

## Why `sshd -T`

A file can say one thing while the running configuration says another, because an earlier file wins. `sshd -T` prints what the daemon will really use, so the assertion is made against that.

## Keep a way back

Test on a disposable server first and keep console access. Automation lowers the risk; it does not remove the need for a second way in.
