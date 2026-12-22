---
title: "Scene and Perspective: The Four Layers That Put a Character Inside a World"
date: 2026-12-22 10:30:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

The character works on its own. Drop it into a street and it turns into a sticker floating over a photograph: the feet do not know where to land, and the figure looks taller than the buildings. Most people conclude that the background lacks detail, so they add paving, signs, cables — and the figure and the scene remain two separate images. The real gap is three basics nobody set: one horizon line everyone obeys, one ruler that converts body height into distance, and one body of air that separates near from far. Fix those three and a background of five brushstrokes will still hold the figure in the same space.

Working digitally helps here and also traps you. Guides can be pulled into real radiating lines, and duplication and transform save redrawing. But layers scale freely, so it is easy to nudge one figure larger or smaller and quietly destroy the proportions. The order below is: set the space, place the figures, add the air.

## 1. Fix the horizon before anything else

The horizon is the camera height. Putting it at 40 percent of the canvas height is a sensible default — slightly below eye level, which makes a composition feel settled. Every horizontal structure in the scene (ground line, windowsill, table edge, distant rooftops) converges toward that line. It is the constitution of the drawing.

It also determines whether the viewer looks level, down or up. Eyes on the horizon means a level view. Eyes below the horizon means the viewer looks down at the character, which suits a figure being appraised. Eyes above the horizon means the viewer looks up, which carries pressure. Digitally, draw one guide across the canvas and lock it; every perspective line afterwards aligns to it.

## 2. Push both vanishing points off the canvas

For a street to read correctly, the two vanishing points sit on the horizon and usually outside the canvas. A workable rule: the distance between them should be 1.6 to 2 times the canvas width. Closer together exaggerates the perspective; further apart approaches a long lens. Assume a 60-degree field of view and the edges will not fish-eye.

Then hold one rule absolutely: all verticals stay vertical and parallel, and only horizontal structures point at the two vanishing points. This is where digital work pays off — pull two guide lines toward the vanishing points, then duplicate window frames, brick seams and lamp posts along them. No spacing arithmetic, just drag until it snaps.

![Two-point construction: both vanishing points sit on the horizon, every horizontal structure line points at them, and all verticals stay vertical](/images/scene-perspective-layers/two-point-diagram.jpg)

## 3. Use the figure as the ruler

The best reference in a perspective drawing is a person. Set a height in pixels for a nearby figure — say 320 px for 1.7 m — then convert by distance: double the distance and the height drops to about 0.55 to 0.6 of the original, not to half, because the eye sees foreshortening rather than a linear ratio. Draw three or four height marks, one each for foreground, middle ground and background, and snap every figure to the mark matching its depth. Nothing exceeds its mark.

An immediate check: with three figures standing near, mid and far on the same street, the line joining their heads should be a straight diagonal that, extended, passes through a point on the horizon. If the heads do not sit on one line, the height conversion is wrong — it is not a matter of "the feeling being off".

![Figures down the street shrink with distance, their head line converging toward the vanishing point while every foot rests on the same ground plane](/images/scene-perspective-layers/street-with-figures.jpg)

## 4. Four layers, one value each

Any drawing with depth breaks into four layers: sky and distant hills, background buildings, middle ground (where the figure stands), foreground occluders. Give each layer a value — 85, 65, 45, 25 percent — and separate them by value before arguing about colour. The foreground is darkest with the strongest contrast; the distance is lightest with the weakest. That single rule creates more depth than any amount of detail.

The figure sits between the middle ground and the background, so its values belong to the middle ground: not darker than a foreground railing, not lighter than the far hills. Group the middle-ground figure, add a light veil of atmospheric colour over the whole group, and it is wrapped in the same air as everything else — which is what stops it from looking pasted on.

## 5. Contact shadow puts feet on the ground

The most direct cause of the sticker effect is a missing shadow under the feet. Build it in three passes: a contact shadow tight against the sole, small and dark with a crisp edge; a cast shadow stretched away from the light, cooler in colour and softer at the edge; and ambient occlusion where the figure meets wall or ground, no wider than 40 px. All three, or the character stands on cotton wool.

The same applies to objects: chair against floor, door frame against wall, shoulder against wall when leaning. On a computer, paint all of it on a single multiply layer so depth and colour can be adjusted in one move.

## 6. Atmospheric perspective: distance is air

Distance in reality is not shrinkage; it is air washing over things. Three rules: contrast falls, saturation falls, hue shifts toward the sky colour. Set rough steps by distance — middle ground down 20 to 30 percent, background down more than half, the furthest ridges reduced to silhouette. If the sky is cold blue, the distance leans cold blue; if it is a dusk orange, the distance leans orange. The rule is "toward the sky", not "toward blue".

![Mountain ridges receding one behind another, each further layer lighter, greyer and less detailed — atmospheric perspective in one image](/images/scene-perspective-layers/atmospheric-layers.jpg)

## 7. Check it at thumbnail size

Finally, shrink the whole image to the size of a thumbnail and look again. At that size detail vanishes and only silhouette and value remain: if you can still see a figure standing in a street that recedes, the space holds; if the figure smears into a stain, or the street flattens into a plane, some layer's value or proportion is wrong. This test checks structure, not touch, which is why it beats zooming in to polish details.

## 8. Three bad habits

1. **Drawing the figure first, background after**: adding a background around a finished figure almost always breaks the perspective to accommodate it; set the space first, place the figure second;
2. **Resizing figures with the scale tool**: three figures at three depths each scaled by hand and the proportions scatter; redraw the silhouette against the height marks instead;
3. **Adding distant detail to create depth**: distance is flatter with more detail; depth comes from value, contrast and colour shift, not brick seams.

## Five questions to check yourself

1. Do all horizontal structures point at a vanishing point on the horizon?
2. Do every figure's eyes or head land on one perspective diagonal?
3. Do foreground, middle ground and background step up in value in that order?
4. Does each figure have a contact shadow pointing the same way as the light?
5. At thumbnail size, do the figure and the street still separate?

## How to practise

Week one: no figures — draw a street using guides only, both vanishing points off-canvas, until every window frame aligns on its own. Week two: place three figures at three depths on that street, calibrate with height marks, and check the head line. Week three: add the four value layers and atmospheric perspective, then shrink to thumbnail size once and fix whatever fails before saving.

For the figure itself, go back to [Character Turnaround](/2026/12/21/character-turnaround/) and lock the proportions down; to light the same scene at different hours, the lighting piece in this series covers it.

---

## Where this series goes next

- **Colour systems**: how to build three reusable palettes;
- **Stylisation**: one line drawing rendered three ways, and what each choice costs;
- **Material and reflection**: painting metal, glass and cloth;
- **Night and neon**: arranging three light sources in a low-light scene;
- **Portfolio and layout**: turning a set of drawings into a book you can send out.

Tell me which one you want first and it gets the same treatment.
