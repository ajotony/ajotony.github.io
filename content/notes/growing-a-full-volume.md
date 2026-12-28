---
title: Growing a full volume while it stays mounted
date: 2026-12-28
summary: A production volume was running out of room. LVM and XFS can grow it online, if you check the layers in order.
draft: false
---

## The pressure

A filesystem that is nearly full gives you little time to think, which is when people delete the wrong thing. Growing it is usually safer than clearing it.

## Look before changing

```
df -hT
sudo pvs
sudo vgs
sudo lvs
```

`df` shows the filesystem. The other three show the layers under it: physical volumes, volume groups and logical volumes. Free space has to exist in the volume group before a logical volume can take it.

## Grow it

```
sudo pvresize /dev/sdb
sudo lvextend -r -l +100%FREE /dev/vg_data/lv_data
```

`pvresize` is for a disk that was enlarged underneath. `-r` grows the filesystem together with the volume, so the two cannot be left out of step. XFS grows while mounted. I took a volume from about 1.40 TiB to 2.44 TiB this way.

## Decide before you type it

XFS cannot shrink, and `+100%FREE` hands over every spare block. If you want room for a snapshot or a second volume, give a fixed size instead.
