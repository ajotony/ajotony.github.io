---
title: When a server does not come back from a reboot
date: 2026-12-28
summary: SSH times out and the clock is running. An order of checks that goes from the console down to the disk.
draft: false
---

## Do not reboot again yet

I have had to take a Debian server into a rescue environment after a reboot left it unreachable. The temptation is to restart once more. Look first, because each attempt can hide what happened.

## Console before rescue

The provider's web console shows where boot stops: the boot loader, the kernel, a filesystem check or only the network. Each points somewhere different.

## From the rescue system

```
lsblk -f
vgchange -ay
mount /dev/vg0/root /mnt
cat /mnt/etc/fstab
journalctl -D /mnt/var/log/journal --list-boots
journalctl -D /mnt/var/log/journal -b 0 -p err
```

Your volume names will differ. Check that every entry in `fstab` matches a real device, that `/boot` is not full, and what the last recorded boot complained about.

## Afterwards

Write down what you saw and what you changed. Before the next round of updates, confirm the console works and a recent backup exists.
