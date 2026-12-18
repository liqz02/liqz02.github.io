---
title: "A Screen Is Not Paper: Your First Lesson in Making Art on a Computer"
date: 2026-12-18 21:20:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

Almost everyone freezes the first time they draw on a computer: the hand moves on the desk, the line appears on the screen, the nib and the cursor sit twenty centimetres apart, and every stroke has a faint plastic feel. Most people put that down to a cheap tablet, buy a better one, and still cannot draw a straight line. The problem is not the hardware — it is that you are running a different tool on paper's logic.

Paper is one stroke, one verdict. A screen is undo, layers and arithmetic. Those look like conveniences, but they change the order of decisions: settle structure first, then surface, then detail. Understand that and the shopping list follows.

## 1. Four differences that matter

- **Separated position**: the hand stays on the pad while the line appears on screen, so your eyes must watch the screen, not the nib. The first three days feel wrong; by the fourth it usually clicks;
- **Undo**: a wrong stroke costs almost nothing. That makes you braver — and lazier. Undoing the same line twenty times is not drawing, it is using undo instead of judgement;
- **Layers**: line, base colour, shadow and highlight live apart and can be changed apart;
- **Computation**: zoom, rotate, mirror, warp and grading are arithmetic. Half a symmetrical leaf plus a flip gives you the other half, which paper cannot do.

![A graphics tablet and a laptop on a desk: the hand works on the pad while the line appears on screen — the most common starting point for making art on a computer](/images/digital-canvas-first-lesson/tablet-and-laptop.jpg)

## 2. Hardware: buy one thing, not a kit

You need one of these three:

- **Tablet**: hand on the pad, line on the screen. An A5-ish working area and at least 2048 pressure levels suit most people — cheap, compact, and it costs you a few days of hand-eye retraining;
- **Pen display**: you draw directly on the screen, so what you touch is what you see, and your neck stops complaining. It costs three to four times as much and eats desk space for the stand and cables;
- **Mouse**: you can draw with it, but every line comes from the pen tool or a long careful trace. Fine for retouching and layout, poor for roughs.

Three numbers are worth memorising: 2048 pressure levels is the floor and 8192 is today's default, with little practical difference while learning; a report rate above 200 points per second keeps fast strokes from trailing; and the working area must map in proportion to the screen, or every circle you draw becomes an ellipse.

Pen nibs are consumables. One wears out every couple of months; keep a box and stop worrying.

## 3. Software and canvas: learn three things only

Paint programs split into three families by what sits underneath: raster, vector, 3D. If you want people, scenes and colour, raster is enough — ignore the other two. Inside a raster program only three things genuinely need learning; eighty per cent of the menus go untouched for three months:

1. **Brush** — really just size, hardness and pressure;
2. **Layer** — order, opacity, blend mode;
3. **Selection** — fence off an area and change only that.

The first job after installing is not hunting for brush packs but setting the canvas up properly: sRGB, at least 1440 pixels on the long side (2000 if it is going to social media), and 300 dpi only when the piece will actually be printed. Too small and every enlargement is a field of mosaic; too large and brush lag will convince you the tablet is broken.

Then map four keys to your left hand — undo, colour picker, brush size, flip canvas — and they will cover most of what you do.

![A line drawing on a pen display: the nib presses on the screen and pressure sets the line's weight, which is a different act from pressing a pencil into paper](/images/digital-canvas-first-lesson/stylus-on-screen.jpg)

## 4. Pressure and brushes: three settings make a line

Pressure does not mean "harder is thicker". The software maps a value from 0 to 1 onto brush parameters, and the default curve is often strange: a light touch produces nothing, a firm one leaves an ink blot. Set the curve to ease in and out so that mid-range pressure matches the line weight you use most, and the tool feels like a different instrument.

Three settings govern a stroke together: size is the nib's width, opacity is how faint the whole stroke sits, flow is how fast paint builds within it. Max all three and the line turns into a marker — hard and dead. Drop flow to about sixty per cent with opacity around eighty and the stroke starts to breathe. Tapered ends come from the acceleration of your entry and exit, not from another brush.

## 5. Layers and blend modes: the price of reversibility

A layer is a sheet of transparent film, stacked bottom to top. The smallest workable set is four: rough, line, base colour, light and shadow. Split the last one in two — a multiply layer for the dark side, an overlay or screen layer for the highlights — and lock the line layer's transparency so colouring never spills outside the drawing.

The gain is reversibility: when someone asks for a brighter face, you move only the highlight layer and the line art never shifts. Paper cannot do that.

The cost is laziness. With enough layers, one colour change means scrolling through ten to find it. Set a rule: past fifteen layers, merge. And as soon as the rough has fixed the structure, drop it to twenty per cent opacity so it stops confusing your judgement from underneath.

![The layer panel: background, line art, shadow and highlight stack bottom to top, each independent, so editing one leaves the others untouched](/images/digital-canvas-first-lesson/layer-panel.jpg)

## 6. Colour management and export

The same file looks warm on your monitor, cool on a phone and washed out on someone else's screen. Three causes cover most of it: mismatched colour space, an uncalibrated display, too little bit depth.

The fixes are plain: stay in sRGB throughout and never mix in an AdobeRGB export; pull brightness down to around 120 before judging greys, because a bright screen turns every shadow into flat black; use 16-bit for large gradients, since 8-bit banding shows.

Then split by destination. For the web, save PNG or high-quality JPEG with the sRGB profile embedded, 1600 to 2000 pixels on the long side. For print, only then move to 300 dpi and CMYK, and accept that the fluorescent green on your screen will not come out of the press. Check the result once on a phone before publishing — a phone screen is the strictest editor you will meet.

## 7. Three bad habits

1. **Zooming to 400% to polish detail**: the proportions are already wrong, and accurate detail cannot save them;
2. **Leaning on infinite undo**: undo makes you brave and stops you thinking — pin the structure down in the rough layer;
3. **Rescuing an image with filters**: filters fix colour, not form or the logic of light.

## Five checks

1. At least four layers, with the line art on its own?
2. Pressure curve adjusted, or still the default?
3. Canvas in sRGB, sized to match its destination?
4. Have you looked at the whole thing at 100%?
5. Turn off the reference — does the picture still stand?

## How to practise

Week one: trace one line drawing with three different brushes, comparing only the lines, not the pictures. Week two: a still life as four separate layers, with permission to change exactly one layer midway. Week three: copy a digital illustration you like without a tutorial, then guess afterwards how many layers it used and which blend modes.

---

## Where this series goes next

- **Building a brush from zero**: how many textures three sliders can produce;
- **Digital light**: lighting setups three times faster than by hand;
- **Rough to finish**: one character through a complete workflow;
- **Three grading tools**: what curves, levels and saturation each actually do;
- **Screen to paper**: export, print, and the colour that shifts in between.

Say which one you want first and it gets written the same way.
