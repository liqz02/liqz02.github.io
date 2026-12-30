---
title: "Batch Renaming: Three Commands Instead of an Afternoon"
date: 2026-12-29 20:10:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

On delivery day the slow part is not the drawing, it is the renaming. Forty files have to become `project_use_index.jpg`, and you open the folder, right-click, rename, enter, next file — an afternoon gone, and the next day the client adds six more.

There are two roads: click one file at a time, or fix the rule first and change everything with one command. The difference is not typing speed, it is whether a **naming formula** exists. With one, the command is three lines. Without one, only your hands can do it.

And client requirements differ every time: one wants "project_index", one wants "title_use_size", one sends an Excel mapping table. With a formula, those are just a different field order; without one, every job starts from zero.

## 1. Fix the formula before touching files

Five fields, one separator, and you are done:

```
project_use_version_date
acme_cover_v03_20261229.jpg
```

Four rules, written down once:

- **All lowercase**, no spaces, no Chinese characters;
- **Dates as YYYYMMDD**, so sorting is chronological for free;
- **Two-digit versions**: v01, v02 — never "final" or "final2";
- **No "new", "final", "fixed"**, words that only record how you felt that day.

The point of a naming convention is not tidiness, it is that **a stranger can open the folder and understand it**. In six months, you are that stranger. There is a practical layer too: spaces and non-ASCII characters become long percent-encoded strings in URLs and turn into mojibake when a folder moves from Windows to macOS to a network drive. Lowercase plus hyphens is not neatness, it is avoiding incidents.

![A good delivery folder: masters for full-size files, web for the site version, print for CMYK, docs for notes — one purpose per layer](/images/batch-renaming-files/delivery-folders.jpg)

## 2. Five levels of folders, no more

Naming and folder structure are two sides of one thing:

```
project/
  01_masters/     originals, never overwritten
  02_web/         sRGB, 1600 px wide
  03_print/       CMYK at 300 dpi
  04_detail/      crops and close-ups
  05_docs/        notes, quote, licence
```

The numeric prefix locks the order; new categories get appended. Past five levels, you are using folders to store what belongs in the file name. One hard rule: nothing in `01_masters` is ever overwritten, compressed or moved — every export is copied out of it. That rule alone saves most of your rework.

![One formula: project, use, description, date, version in order — a good name reads at a glance, a bad one (final_v2_revised) only records how many times it changed](/images/batch-renaming-files/naming-formula.jpg)

## 3. Dry run before anything runs

Batch renaming has exactly one risk: there is no undo. So always print first:

```powershell
Get-ChildItem *.jpg | ForEach-Object {
  "$($_.Name)  ->  acme_cover_$($_.Name)"
}
```

This only prints who becomes what. When it looks right, replace the print with the rename. The dry run also surfaces two hazards: new names that collide (two files computing the same name, the second overwriting the first) and files locked by an application, which you can close before the real pass.

![Dry-run output: original name on the left, new name on the right — thirty seconds of checking buys you one avoided disaster](/images/batch-renaming-files/dry-run-output.jpg)

## 4. Three PowerShell commands worth memorising

**Add a prefix:**

```powershell
Get-ChildItem *.jpg | Rename-Item -NewName { "acme_cover_" + $_.Name }
```

**Replace a string (spaces to hyphens):**

```powershell
Get-ChildItem *.jpg | Rename-Item -NewName { $_.Name -replace ' ', '-' }
```

**Pad a sequence (`{0:d2}` is two digits; use `d3` past 99):**

```powershell
$i=1
Get-ChildItem *.jpg | Sort-Object Name | ForEach-Object {
  $n = "acme_cover_{0:d2}.jpg" -f $i
  Rename-Item $_.FullName -NewName $n
  $i++
}
```

Keep `Sort-Object Name`: without it, the numbering follows whatever order the file system hands back. All three commands rename only — `Rename-Item` cannot move files between folders. Use `Move-Item` for that, and never mix the two in one command, or you will not know which step broke.

## 5. Handle extensions separately

`.jpeg` to `.jpg`, `.tif` to `.tiff`, both by replacement:

```powershell
Get-ChildItem *.jpeg | Rename-Item -NewName { $_.Name -replace '\.jpeg$', '.jpg' }
```

`\.` and `$` are not optional: without the anchor, `.jpeg` anywhere inside a name gets replaced and the tail of the file name disappears. One more trap: Windows hides extensions by default, so the name you see is not the full name. Turn extensions on before renaming, or you will add a second `.jpg` to a file that already has one.

## 6. Keep a mapping table

Export old names before starting:

```powershell
Get-ChildItem *.jpg | Select-Object Name | Export-Csv rename-before.csv -NoTypeInformation
```

Export again after. Put both tables side by side and you can walk backwards. When a client asks for "the original IMG_2043", you have evidence. Keep the CSV with the project, on the same level as the quote and the licence; a year later, reading the table beats reading your memory.

## 7. Three fixed occasions

- **Before delivery**: apply the client's convention and pack afterwards, do not wait to be asked;
- **Before uploading to a site**: lowercase and hyphens matching the slug, so image paths never contain spaces;
- **Before archiving**: `year/project` folders, file names carrying only use and version.

The requirements differ but the formula is one, only the prefix changes: delivery follows the client's rules, uploads follow the URL's rules, archiving follows yours. Do all three the same way and in a year your drive is searchable rather than a warehouse you navigate from memory. Neat delivery names also buy free trust — a client who sees ordered files assumes you are organised, and the rest of the conversation goes easier.

## Three bad habits

1. **Clicking through Explorer**: forty files is survivable, four hundred is not;
2. **Renaming without a record**: no table, so an old version can only be redrawn;
3. **Dates in mixed formats**: some 12-29, some 2026.12.29, and sorting falls apart.

## Five questions to check yourself

1. Are names all lowercase, with no spaces and no non-ASCII characters?
2. Is the date YYYYMMDD everywhere, and the version two digits?
3. Did you dry run and read the output before executing?
4. Are there CSVs for both before and after?
5. Are folders within five levels, one purpose per layer?

## How to practise

Week one: rename one existing project folder to the formula — dry run three times, then execute, and save the mapping table with the project. Week two: put the three commands in a `.ps1` file you can right-click and run, with a comment saying what each one does. Week three: archive a year of scattered images into `year/project` and count how many manual clicks you skipped — most people go from two hours to ten minutes the first time.

For turning an archive into a book see [Portfolio and Layout](/2026/12/23/portfolio-layout/); for reusing old work see [Old Work, Reorganised](/2026/12/28/old-work-reorganised/).

---

## Where this series goes next

- **Weather and cloud**: six ways to paint the same sky;
- **Subtitles and layout**: placing type so it never covers a face;
- **Backups and versions**: finding version 12 of a file a year later;
- **Client email templates**: five messages that carry a whole project;
- **Automated export**: one setting, every size at once.

Tell me which one you want first and it gets the same treatment.
