---
title: "Screen to Paper: Export, Print and the Colour in Between"
date: 2026-12-18 23:10:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

Almost everyone freezes the first time they print a picture: the glowing cyan-green on screen becomes a flat grey on paper; the same file looks more vivid on someone else's phone and duller on your own printer.

Nothing was painted wrong. Two media are speaking under two sets of rules. A screen emits light and builds colour by addition; paper reflects light and keeps colour by absorbing it. Some of what the first can do, the second simply cannot.

## 1. Three parameters decide everything

- **Colour space**: screens use RGB, presses use CMYK. RGB's gamut is a ring wider than CMYK's, and the outermost ring — fluorescent green, bright orange, saturated violet — cannot be printed;
- **Resolution**: a screen counts pixels, print counts density. The same file is 10 cm at 300 dpi and 20 cm at 150 dpi;
- **Bit depth**: 8-bit is fine day to day; use 16-bit for wide gradients and big skies, or the print shows banding.

Of the three, colour space is the one most often ignored and the one that produces "this prints nothing like my screen".

One thing is often confused with these: screen brightness is not a colour parameter. Set the display too bright and every shadow looks like it holds detail — and prints as a slab of black. Judge shadows at around 120 brightness, then decide whether to lift them.

## 2. The border between sRGB and CMYK

A route that avoids most detours: work in sRGB throughout, and convert by destination at delivery.

- For the web and social: stay in sRGB. Converting to CMYK only makes it duller;
- For a printer: ask which profile they want first, then convert. Different paper and different presses give very different CMYK results, so converting by feel is gambling;
- For brand colours: ask for a spot colour (Pantone, for example). It is more reliable than any CMYK recipe.

To know in advance whether your colour can be printed, use soft proofing: turn on Proof Colors, load the press profile, and the screen simulates CMYK. Whatever suddenly goes dull is what cannot be printed.

Paper counts too. Under the same CMYK, coated stock takes little ink and stays bright; uncoated stock drinks ink and goes quiet; recycled stock is yellowish and warms every white. The same file on a different paper can shift half a step — that is not the file's fault.

![A design on screen beside a spread of CMYK proof sheets: the same artwork, with the emissive version brighter and more saturated than the ink, especially in the blues and greens](/images/screen-to-paper/print-vs-screen.jpg)

## 3. 300 dpi is a result, not a setting

People treat 300 dpi as a switch. It is arithmetic: pixels divided by physical size. One table covers most cases:

- A4 (210 × 297 mm) at 300 dpi = 2480 × 3508 pixels;
- A3 likewise, about 3508 × 4961;
- A postcard (148 × 100 mm) at 300 dpi = 1748 × 1181;
- A poster (A2, 420 × 594 mm) is fine at 150 dpi, about 2480 × 3508.

So the order is: fix the finished size, compute the pixels, then create the canvas. Done backwards, upscaling is the only option, and upscaling always blurs.

When the size is fixed and the pixels are not enough, resampling is all that is left. Modern smart upscaling rescues line work but not texture and brushwork, which is why getting the numbers right at the start is so much cheaper.

![RGB against CMYK gamut: the screen can show more colour on the left, ink can print less on the right, and what gets squeezed out in the conversion is exactly the dulling you see](/images/screen-to-paper/rgb-vs-cmyk.jpg)

## 4. Bleed, safe area, trim marks

- **Bleed**: 3 mm beyond the finished size on all four sides, with background colour running into it, or a slightly off cut shows a white edge;
- **Safe area**: keep anything important at least 5 mm inside the finished edge. Trimming machines wander;
- **Trim marks**: don't draw them inside the artwork. Let the printer cut to the file size; if marks are required, put them on a separate layer marked "do not print".

For small pieces such as cards and postcards, 3 mm bleed and 4 mm safe area are the usual numbers.

For anything folded — leaflets, packaging — mark the fold lines separately and keep artwork at least 2 mm away from them, or the pattern lands off-centre after folding.

## 5. Proofing: print one A4 first

Before the real run, put out one A4 on a home printer or at a copy shop and look at it under the same light as the finished piece. This catches three things:

1. Whether the shadow has collapsed into a black mass;
2. Whether the highlight holds detail or has gone dead white;
3. Whether the whole thing leans yellow or blue.

A home inkjet is off in a different direction from a press, so this proof verifies tonality, not exact colour. For exactness, ask for a digital proof and keep a signed copy.

A digital proof is produced by the printer on their own machine and stock and is closest to the final result; a press proof is pulled after the run has started — the most accurate and the most expensive. Use digital proofs for small runs, and insist on a press proof for large ones.

## 6. The delivery checklist

Check five things before handing files to a printer:

- Format: PDF (keeping vectors and text) or TIFF. Never a compressed JPEG;
- Colour: converted to CMYK as asked, or sRGB with a note;
- Resolution: 300 dpi, size matching the finished piece, bleed included;
- Layers: flattened for the print file, plus a layered source on file;
- Naming: project_size_version_date, for example `poster_A2_v03_1218.pdf`.

## 7. Calibrate the display once

Calibration is not about making the screen look nice. It is about stopping the screen from lying. Three settings: white point 6500 K, gamma 2.2, brightness around 120.

With a colorimeter it takes ten minutes and the software walks you through it. Without one, the system calibration wizard at least gets brightness and gamma right. Then fix the room lighting too — daylight by a window and a desk lamp at night are not the same viewing condition.

Once a month is enough. A new monitor, a moved desk, a changed lamp: recalibrate.

## 8. Three bad habits

1. **Treating screen brightness as a standard**: at maximum, every shadow looks detailed and prints as a black hole;
2. **Shipping without an ICC profile**: the next machine guesses what your colour meant;
3. **Delivering heavy JPEGs**: blocky edges and ringing, magnified into dirt on press.

## Five checks

1. What is the finished size, and did you compute the pixels for it?
2. Is an ICC profile embedded?
3. Is there 3 mm of bleed?
4. Did you check the shadow and the highlight on a proof?
5. Did you look at it once under an ordinary desk lamp?

## How to practise

Week one: re-export three old pictures at A4 300 dpi and compare file sizes and detail. Week two: take one, soft-proof it, and write down which colours go dull. Week three: actually print one A4, look at it by a window and under a lamp, write the differences down, and correct them next time.

---

## Where this series goes next

- **Character sheets**: keeping one character consistent across three views;
- **Scene and perspective**: four layers that put a figure inside an environment;
- **Colour systems**: how to build three palettes you can reuse;
- **Stylisation**: one line drawing, three styles, and what each one costs;
- **Portfolio and layout**: turning a set of pictures into a book you can send out.

Say which one you want first and it gets written the same way.
