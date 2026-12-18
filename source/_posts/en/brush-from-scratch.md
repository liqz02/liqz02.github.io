---
title: "Building a Brush from Zero: How Many Textures Three Sliders Can Make"
date: 2026-12-18 21:50:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

Almost everyone goes through this: download a three-hundred-megabyte brush pack, install three hundred brushes, and the line that comes out is still the same limp grey worm. So you download another pack, and get disappointed again.

The problem is not that you own too few brushes. It is that you do not know which parameters a line's character grows out of. Learn the parameters and three brushes cover eighty per cent of a picture. Skip them and three hundred brushes are three hundred versions of the same blur.

## 1. A brush is not a material, it is a set of operations

Swap a charcoal stick on paper and the grain, the hardness, the way it crumbles are physical facts. Swap a brush on screen and the same code is running with different coefficients. So "texture" on a computer is always a combination of three things: the shape of the tip, the path it travels, and the way colour stacks.

Take those apart and any brush can be read, and rebuilt.

One aside: brush packs are addictive because installing takes one click while tuning takes judgement. The first is consumption; the second is practice.

![Watercolour, oil and pencil strokes side by side on one canvas: the difference in shape, edge and pigment build-up comes from tip, spacing and flow, not from the material itself](/images/brush-from-scratch/brush-textures.jpg)

## 2. What the three main sliders actually do

- **Size**: the diameter of the tip. Remember it is tied to canvas size — the same brush is four times as thick on a 1000-pixel canvas as on a 4000-pixel one;
- **Opacity**: how faint the whole stroke sits, like a sheet of half-transparent film with even density throughout;
- **Flow**: how fast pigment comes out. At low flow, places the stroke crosses again get darker, which gives a stroke a beginning, a middle and an end.

The commonest mistake is treating opacity and flow as one dial. The difference is simple: opacity decides how pale the stroke is, flow decides whether it deepens as it repeats. Want a stroke that breathes — lower the flow. Want a whole area translucent — lower the opacity.

## 3. Hardness and the pressure curve are the other half

Hardness decides whether the edge is cut with a knife or fogged with a spray. At 100% the line looks like a marker with a razor edge; below 30% the edge begins to transition, which suits skin and clouds.

The pressure curve decides how much force gives how thick a line, and the default linear mapping is usually poor: a light touch does nothing and a firm one floods. Set the curve to ease in and out so mid-range pressure matches the width you use most, and the same tablet feels like a different tool.

One more switch people forget is stabilisation — smoothing, StreamLine, whatever the program calls it. For line art, 15–30% is steadiest; past 50% the entry and exit of every stroke get flattened and the hand starts to feel laggy.

![The brush settings panel: beyond size and hardness there are spacing, shape jitter and texture pages, and that is where most of the texture lives](/images/brush-from-scratch/brush-settings-panel.jpg)

## 4. The rest of the parameters do only three things

Dozens of checkboxes collapse into three groups:

1. **Spacing**: how densely the tip stamps along the path. One to five per cent gives a continuous line; ten to twenty-five per cent starts to grain; past fifty it becomes a dotted line. A pencil's grain comes mostly from spacing plus texture, not from a brush named "pencil";
2. **Jitter**: size, angle and roundness. A little size jitter varies the weight, angle jitter turns a flat tip, which suits hair;
3. **Texture**: a greyscale image used as paper grain. Its scale must follow the canvas, or the grain turns into blocks when you zoom.

## 5. Build a pencil: three minutes

Size 6–12 pixels (on a 2000-pixel canvas), hardness 80%, spacing 3%, flow 60%, about 10% size jitter, and a fine paper texture.

The line comes out hairy at both ends and slightly solid in the middle, which is as close to a paper pencil as it gets. The point is not that it looks like a pencil — it is that **you decide how hairy it is.**

Don't test a brush by drawing circles. Draw a set of hatching lines of different lengths: the entry of a short line, the steadiness of a long one, and the release at the end tell you its temperament in one go.

## 6. Build a charcoal stick: big, soft, stacking

Size 40–80 pixels, hardness 10%, spacing 15%, flow 85%, texture strength 40%, blend mode multiply.

Charcoal comes from grain and accumulation: two or three passes over the same place darken it visibly, which is exactly how charcoal builds a shadow. Never use it for detail; use it to lay in large masses.

## 7. Build a watercolour: low flow and a wet edge

Size 60 pixels and up, hardness 0%, flow 20%, opacity 30%, wet edges on (or an edge-darkening option), and colour mixing on.

What makes it read as watercolour is not the colour but the fact that **the edge is darker than the middle**. That comes from the wet edge; lowering opacity will never do it. The commonest mistake is stacking layers until they dry — a wet edge means precisely that you do not wait.

## 8. Too many brushes slows the machine

Every textured brush loads an image. Install three hundred and the panel takes seconds to open; make the brushes large with tight spacing and the canvas stutters the moment you zoom in. Keep ten you actually use, delete the rest, and the machine speeds up noticeably.

And the smarter a brush engine is, the more compute it wants. Dozens of layers plus a huge brush usually hits memory before it hits the graphics card.

## 9. Three bad habits

1. **Collecting instead of tuning**: a downloaded brush never fits, because what doesn't fit is the parameters, not the brush;
2. **One brush for everything**: rough, fill and finish with the same tip gives a picture that is uniformly mushy;
3. **Ignoring canvas size**: a brush tuned on an 800-pixel canvas falls apart at poster size.

## Five checks

1. Can you state the spacing and flow of your three main brushes?
2. Have you adjusted the pressure curve, or is it still the default line?
3. Can you tell opacity from flow?
4. Is brush size set relative to the canvas, or dragged by feel each time?
5. How many of the brushes in your panel did you use this month?

## How to practise

Week one: using only size, hardness and spacing, build a pencil, a charcoal and a marker, and draw one 10 cm sheet of hatching with each. Week two: run the same line drawing through all three and compare how the weight changes. Week three: take someone else's picture, guess which families of brush it used, then build one yourself to match.

---

## Where this series goes next

- **Digital light**: lighting setups three times faster than by hand;
- **Rough to finish**: one character through a complete workflow;
- **Three grading tools**: what curves, levels and saturation each actually do;
- **Screen to paper**: export, print, and the colour that shifts in between;
- **Brushes and canvas size**: why the same brush dies when the canvas changes.

Say which one you want first and it gets written the same way.
