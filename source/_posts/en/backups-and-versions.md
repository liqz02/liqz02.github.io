---
title: "Backups and Versions: Finding Version 12 a Year Later"
date: 2026-12-30 21:15:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

The client says "actually, use the face from the third pass". You look at the desktop and find five names: `final`, `final2`, `final2_edit`, `FINAL`, `final-actually-last`. None of them is the one. Then the drive clicks once and six projects are gone together.

Reaching version twelve is normal. Not being able to find it is the problem. Backups and versions are two different jobs: **versioning answers "which one", backup answers "does it still exist"**. Do both and you actually have ground under you. Neither takes more than an hour to set up, and between them they decide whether next year ends in a delivery or an apology.

## 1. Sync is not backup

Putting files in a cloud drive feels safe and has three traps:

- **Delete means delete**: sync mirrors your local deletion to the cloud, sometimes within the hour;
- **Corruption syncs too**: an autosave of a broken file overwrites the good one;
- **Version history expires**: most free tiers keep 30 days, paid tiers 180, and past that there is nothing to look up.

So sync only solves "it exists on another machine", not "it comes back". A real backup is a separate copy that does not follow your live edits. One quieter trap: the sync client's local cache is a favourite target of disk cleanup tools, and once deleted, the cloud copy is still there but restoring it costs hours of downloading.

![One file: cloud sync mirrors every change within minutes, the offline drive catches up weekly — the second one is the copy that survives a bad edit](/images/backups-and-versions/sync-is-not-backup.jpg)

## 2. 3-2-1: three copies, two media, one off-site

Forget elaborate schemes, remember three numbers:

- **3 copies**: the working file, a local backup, an off-site copy;
- **2 kinds of media**: a drive and a cloud count as two; two drives in the same room count as one;
- **1 off-site**: cloud storage, or a drive kept somewhere else.

For an illustrator the cheapest working combination is **local SSD + an external drive plugged in weekly + cloud storage syncing automatically**. Three copies, and any single failure leaves two lives. Size it honestly: a PSD project runs 200 MB to 2 GB, a year usually stays under 500 GB, so a 1 TB drive and 200 GB of cloud are enough. Do not buy the biggest and most expensive.

![Copy one is the file you edit daily, copy two is the cloud sync, copy three is the weekly offline drive — and it stays unplugged; that last part is what people skip](/images/backups-and-versions/three-two-one.jpg)

## 3. How to name versions

Versioning is not "more copies", it is **checkpoints**:

- **v01–v05**: daily iteration, several saves a day go into the same number;
- **Checkpoint versions**: line art approved, colour approved, delivered — one each, named for the stage;
- **Two files per version**: the source (PSD, CSP, Procreate) and an exported JPG; either alone is incomplete;
- **Before deleting**: remove intermediate drafts freely, never a checkpoint.

The test for a checkpoint is simple: the version the client might name is a checkpoint. Everything they will never name can be cleared weekly, so the drive does not fill with twenty "edit2"s.

## 4. Autosave is not versioning

Autosave covers "lose ten minutes to a power cut", not "go back three hours":

- Set the interval to 5–10 minutes, not 30;
- At the end of each stage, `Save As v03` by hand instead of only pressing Ctrl+S;
- In-app history (Photoshop's history, CSP's autosave) lives inside one session and is gone when you close.

![A version history panel lists the time and state of every save — it can rescue "yesterday's version", but only if that save actually happened](/images/backups-and-versions/version-history-panel.jpg)

## 5. How to use the external drive

- **Weekly increment**: copy only the folders you changed, five minutes;
- **Monthly full**: mirror the whole drive, so deletions and edits are not missed;
- **Unplug it otherwise**: left connected, ransomware or a careless delete takes it down with the machine;
- **Rotate two drives**: A at home, B at a studio or a relative's, swapped monthly.

Price is not the point. The drive that actually gets plugged in is the good drive. Mechanical drives last roughly three to five years; replace on schedule and keep the old one as a final archive rather than formatting it.

## 6. How to use cloud storage

- **Pick one with version history**, at least 30 days;
- **Keep source files out of folders edited from several machines** — two computers opening the same PSD produce "conflicted copy";
- **No spaces in file names**, so a conflict is obvious at a glance;
- **Install the client on both machines**, and wait for the sync icon to finish before shutting down.

## 7. Rehearse the restore

The most dangerous illusion in backup is "I have a backup". Rehearse quarterly:

1. Pick any project from last year;
2. Restore it into an empty folder — no renaming, no overwriting;
3. Open the source and check the layers, and whether fonts are missing;
4. Record how many minutes it took to get to an openable file.

Over thirty minutes means the process is too tangled and needs simplifying. A backup you cannot restore is not a backup. Check one more thing while rehearsing: are the fonts and brushes in the backup too? Missing fonts are the most common crash after a restore.

## 8. Three time scales

Split backup into three frequencies and put them in a calendar:

- **Daily**: autosave plus cloud sync (hands off, but confirm the icon is green);
- **Weekly**: plug in the drive, copy the increment, five minutes;
- **Monthly**: full mirror, swap the drives, spot-check an old project.

Written into the calendar and ticked off. Backups kept in memory break during your busiest week. A better trick is to chain the drive to a fixed action — every Friday before shutdown — because chained habits survive.

## Three bad habits

1. **Naming everything "final"**: three months later you cannot tell which final it is;
2. **Leaving the backup drive plugged in**: one mistake takes both copies;
3. **Never restoring**: you believe you have a backup until the day the archive turns out to be corrupt.

## Five questions to check yourself

1. How many copies exist now, across how many kinds of media?
2. Is the cloud copy really syncing from a working folder, not just the same disk?
3. Does every checkpoint have both a source file and an exported JPG?
4. When was the external drive last plugged in?
5. When was the last restore rehearsal, and how many minutes did it take?

## How to practise

Week one: inventory your copies, draw your own 3-2-1 diagram, and fill the missing leg. Week two: add checkpoints to the project in progress — line art, colour, delivery — and restore one of them for real. Week three: put the weekly plug-in and monthly swap into the calendar, run it four weeks, and note where it broke.

For naming and folder layers see [Batch Renaming](/2026/12/29/batch-renaming-files/); for putting old files back to work see [Old Work, Reorganised](/2026/12/28/old-work-reorganised/).

---

## Where this series goes next

- **Subtitles and layout**: placing type so it never covers a face;
- **Client email templates**: five messages that carry a whole project;
- **Automated export**: one setting, every size at once;
- **Beyond the rule of thirds**: five arrangements that hold a frame;
- **Colour management, first steps**: one red on three screens.

Tell me which one you want first and it gets the same treatment.
