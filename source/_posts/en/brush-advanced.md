---
title: "Brushes, Advanced: Building One Set from Texture Brushes and Custom Shapes"
date: 2026-12-23 18:10:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

You have collected two hundred brushes, you switch ten times while painting one image, and every switch means re-testing the feel: this one is too hard, that one scatters the moment you lean on it, a third fills the stroke with noise. So you assume you do not have enough brushes and download another pack. The problem is not quantity. You do not have a set — and a set means these brushes work in one coordinate system: the same size range, the same pressure curve, the same texture source. Loose brushes, however pretty, each speak their own language inside one picture.

Building a set takes an afternoon. Below is the order: sort by function, then fix the shape, then lock the parameters.

## 1. A set does four jobs

Do not file brushes by style; file them by function. A usable set is eight brushes:

- **Blocking, soft and hard**: for large value masses, one soft edge and one crisp;
- **Shaping, soft and hard**: medium size, for turning forms and cleaning edges;
- **Two textured brushes**: one coarse grain (dry brush, charcoal), one fine (paper, cloth);
- **Two accents**: one scatter (dry streaks, dust, grass), one shaped (leaves, gravel).

After those eight, everything else can be handled by changing size and pressure. Most of what sits beyond twenty is the same function under a different name.

## 2. Shape handles the outline, texture handles the surface

A brush is decided by two layers: the **tip shape** decides whether the stroke has a clean edge, the **texture** decides whether its surface has grain. Never merge the two jobs.

Shape is the tip's hardness plus spacing. Below 4% spacing the stroke fuses solid; 8–15% starts to show soft seams; past 25% it becomes a dotted line. For "clean but continuous", lock spacing at 6–12%.

Texture is a greyscale image laid over the shape, and Depth decides whether paint reaches the hollows: at 100% the hollows stay empty and grain is hardest; at 0% the texture disappears. The useful range is in between: 30–60%. Scale sets grain size — 60–80% for skin, 100–130% for cloth. Grain has to be small relative to the picture to read as material; too large and it becomes a print.

![The texture pattern library in the brush panel: same tip, different grain — outline unchanged, surface entirely different, which is what makes texture a separate variable](/images/brush-advanced/texture-patterns.jpg)

## 3. Lock three parameters, leave the rest off

Beginners switch on all ten options and the brush turns into a noise generator. Start with only three:

1. **Size Jitter, Control set to Pen Pressure, jitter 0%**: let pressure drive width; do not stack randomness on top;
2. **Spacing 6–12%**: err on the dense side, never gaps;
3. **Texture Depth 30–60%, Scale 100%**: grain visible but not shouting.

Everything else — Angle Jitter, Roundness Jitter, Scatter, Colour Dynamics — starts at zero. Once the brush draws a stable line at three pressure levels, add one option, test ten strokes, then consider the next.

![Shape Dynamics panel: size jitter driven by pen pressure, angle jitter only 11%, everything else off — and the three stroke rows on the right show how quickly more jitter turns a line into debris](/images/brush-advanced/shape-dynamics.jpg)

## 4. How to make a custom shape

Half of any purchased pack never fits, because the shapes did not grow out of your own drawing. Making one takes ten minutes:

1. On a 1000×1000 canvas, paint in black the tip you want: a bristle, a leaf, a blob of ink;
2. Leave 8% transparent margin — if the shape touches the canvas edge it gets clipped flat;
3. Keep a single greyscale channel, black on white, no semi-transparent fringe;
4. Define it as a brush and name it by purpose, not "new brush 3".

The amount of detail in the shape caps how large it can go. A shape with three or four undulations starts to look fake at 300 px. To survive large sizes the shape needs twenty-plus small notches. That is also why dry brush and charcoal cannot simply be scaled up — what enlarges is the notch, not the grain.

## 5. Dual Brush does one thing: break up

Dual Brush multiplies two tips; used the wrong way it is a field of dots. One rule: **the main tip carries the shape, the second only breaks it up**.

- Pick a sparse scatter tip, Scale 60–80%, not the same size as the main tip;
- Multiply mode, so the second pass only subtracts;
- Only one of the two may carry texture. Two textured tips bite into each other and the edge turns dirty;
- Break-up strength 40–60%; beyond 80% the main shape is gone.

![Fifteen strokes from dry brushes: the same tip produces width, dry streaks and cracking through pressure and angle alone, which shows break-up belongs to the tip rather than to a separate brush](/images/brush-advanced/dry-brush-set.jpg)

## 6. Naming and storage

Whether a set survives depends mostly on naming. Use three segments: number, function, trait.

`01-block-soft-large`, `02-block-hard-medium`, `05-texture-dry-coarse`, `08-accent-scatter-fine`.

Numbers follow the order you use them, not how good they look. Keep a test sheet too: a 1600×1200 white canvas, each of the eight brushes drawn three times (light, medium, heavy), saved beside the brushes. Open the folder in six months and one glance tells you what the set is for.

Export the eight together as one .abr. Exporting them one by one is how those two hundred brushes happened.

## 7. Change the paper, not the shape

This is the core of "a set": when the style changes, swap the texture first and keep the shape.

- Watercolour to oil: raise Depth from 40% to 60%, drop Scale from 100% to 80%, shape untouched;
- Thick paint to cel: set Depth to zero, drop spacing from 10% to 4%, and the edge hardens instantly;
- Change of paper: replace only the texture image, canvas grain for paper grain, shape and parameters untouched.

Shape is the feel; texture is the surface. The feel should stay stable, the surface can change daily. Do it the other way — a new set for every style — and you never learn the temperament of your own brushes. The three styles in the stylisation piece are, in practice, three texture settings on one set.

## 8. Three bad habits

1. **Two hundred collected brushes, parameters never touched**: nine tenths of a brush's behaviour comes from settings, not from the tip image;
2. **Texture, dual brush, scatter and colour dynamics all on at once**: you cannot tell which one caused the dirty edge;
3. **A 100% hard round for hair and cloth**: hard edges are for cleaning up; mid-tones belong to textured soft brushes.

## Five questions to check yourself

1. Can you count your working brushes to under ten?
2. Is every one of them sitting between 6% and 15% spacing?
3. Is texture Depth parked at 30–60%, or re-tuned every time?
4. Does the second tip in your dual brush only break up, with no texture of its own?
5. Can you say what pixel size your "soft blocking" brush stops working at?

## How to practise

Week one: cut the current collection to eight, move the rest into a group called "spares" and paint without opening it. Week two: make three shapes — a bristle, a leaf, a blob of ink — pair each with a texture, and add them to the test sheet. Week three: paint three small studies (watercolour, thick paint, cel) with the same eight brushes, changing only texture and spacing, then look at them side by side.

For building the very first brush from zero, see [Brushes from Scratch](/2026/12/18/brush-from-scratch/); for matching grain to real materials, [Material and Reflection](/2026/12/23/material-and-reflection/) has the ratio table.

---

## Where this series goes next

- **Storyboard**: one shot told on a single page;
- **Water and weather**: rain, fog, reflective water;
- **Urban sketching**: what to keep when you draw a street in a day;
- **Commissions and quotes**: how one illustration travels from enquiry to delivery;
- **Old work, reorganised**: turning three-year-old drawings into usable material.

Tell me which one you want first and it gets the same treatment.
