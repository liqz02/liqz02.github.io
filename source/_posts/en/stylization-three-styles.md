---
title: "Stylisation: One Line Drawing, Three Ways — And What Each One Costs"
date: 2026-12-23 15:50:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

The same character can be painted with thick atmosphere, rendered flat and clean, or inked with real force. Most people try to change style by swapping brushes or slapping a filter over the line art, and the result is only blurrier or dirtier — the style has not moved. The reason is simple: style is not a filter. It is a combination of four parameter groups — edge softness, how many value steps, how the colour is shifted, and how much detail per unit area. Set all four together and a style appears. Change only one and the picture just looks out of tune.

Digital work has a natural advantage here: line art, flat colour, shadow and highlight each live on their own layer, so switching a group off gives you another style. Do not draw three times — draw once and vary the parameters.

## 1. Fix what must not change

Any controlled comparison begins with the character, proportion, pose, camera and background held still, changing one variable at a time. Otherwise, after three versions you cannot tell whether the difference came from the style or from the composition. Keep the line art in its own file and copy it for each version; not a millimetre of shift.

## 2. Edges: softness sets the first impression

This is the most effective and most overlooked group. The harder the edge, the more the picture reads as graphic design; the softer, the more it reads as painting.

- **Flat / cel**: shadow edges feathered 0 to 2 px, boundaries crisp enough to see the straight division;
- **Semi-painterly**: feathered 8 to 15 px, with the shadow boundary slightly broken;
- **Painterly**: feathered beyond 30 px, boundaries dissolved with brushwork so no "line" is findable.

In the software this group is layer feathering and eraser hardness. Duplicate the shadow layer three times and feather at 0, 12 and 30 px — the fork between the styles becomes visible immediately.

![One character rendered three ways — painterly cover art, forceful comic, clean cel — with shadow edge softness as the first visible difference](/images/stylization-three-styles/three-renders.jpg)

## 3. Value: two steps, four, or continuous

The second group is how many steps the value ladder has. It decides whether the picture reads as a sticker or as a photograph.

- Two steps (light plus shadow): classic flat colour, clean, suits animation and merchandise;
- Four steps (light, mid, shadow, reflected): the usual semi-painterly setting, clear volume without clutter;
- Eight steps or a continuous ramp: painterly and realistic work, with skin that transitions smoothly — and goes grey when scaled down.

A concrete exercise: add a threshold adjustment layer, push the image to two steps and look, then to four. If the features collapse at four steps, the shapes are not clear enough. Fix the drawing before adding steps.

## 4. Colour: saturation ceiling and shift

The third group is the maximum saturation plus the direction of hue shift.

Flat styles usually limit the palette to five or seven colours, and can run saturation at 70 to 85 percent because the areas are small and the shapes whole. Painterly work tolerates more colours but drops overall saturation to 40 to 55 percent and builds atmosphere with ambient colour — shadows cool, lights warm, shifted 10 to 20 degrees. Comic ink work goes the other way, cutting saturation to about 30 percent so the black line carries the picture.

## 5. Detail density: strokes per 100 pixels

The fourth group is the number of brush marks per unit area — the most measurable of the four. Count a 100×100 px patch:

- Flat: 0 to 3 strokes, nothing beyond essential highlight and shadow;
- Semi-painterly: 5 to 10 strokes, concentrated at structural turns;
- Painterly: more than 15 strokes, the whole patch covered in marks.

The beginner's error is applying painterly density to a flat composition: simple shapes with a busy surface, which reads as both dirty and noisy. Density has to match edge hardness and value steps.

![The same character across eight controlled style variations, identity, pose and composition unchanged — only line, colour, shadow and detail density differ](/images/stylization-three-styles/eight-variations.jpg)

## 6. Line: keep it or lose it, and how thick

Whether the line art survives is the watershed. Cel keeps clean lines at 3 to 8 px, thick on the outer contour and thin inside, and may break the line at the terminator; painterly work merges the line into the colour blocks, leaving only a dark accent where structure must be read; comic style pushes the contrast so the thickest line is four times the thinnest.

A practical check: shrink the image to 25 percent. If the line is still there and the structure still readable, the line work is right. If the line smears into a grey fringe, there is too much of it, or it is too thin.

![Cel close-up: hard-edged shadow, limited palette, clean line — the features still read at small size](/images/stylization-three-styles/cel-shading-closeup.jpg)

## 7. Three routes and their costs

Fix the four groups into three sets:

- **A, flat**: feather 0–2 px, two value steps, saturation 75 percent, three strokes, line kept. Fast, batchable, readable when small; suits animation, merchandise, social images. The cost is weak volume — complex light cannot be expressed.
- **B, semi-painterly**: feather 12 px, four steps, saturation 55 percent, eight strokes, line half-merged. The best balance, suits single illustration and covers. The cost is roughly double the time of A, and higher cost to revise.
- **C, painterly**: feather beyond 30 px, continuous value, saturation 45 percent, fifteen strokes or more, line removed. The strongest atmosphere, suits key visuals. The cost is slow work that depends on light design, and it blurs when scaled down.

Pick by use, not by taste: batch output that must move, or print at small size — take A. One key visual that has to hit — take C. Everything else sits best on B.

## 8. Three bad habits

1. **Treating a brush swap as a style change**: a brush alters surface texture, not edges, values, saturation or density — ten brushes still give the same picture;
2. **Changing three groups at once**: the edges soften, the colours shift, the detail rises, and afterwards you cannot tell which change did the work;
3. **Painterly density on a flat drawing**: simple shapes with a fragmented surface always reads dirty — the most common case of effort pointed the wrong way.

## Five questions to check yourself

1. Are the line art, proportion and composition identical across the three versions?
2. Is shadow-edge feathering the largest difference between the three styles?
3. Do the number of value steps match the style you are aiming at?
4. Does the detail density match the edge hardness?
5. At 25 percent size, can the three styles still be told apart?

## How to practise

Week one: take one line drawing and change only edge feathering (0 / 12 / 30), three versions, no colour changes allowed. Week two: fix the feathering and change value steps (two / four / continuous), three more versions, comparing volume. Week three: freeze the best combination into three templates — layer structure, palette and brushes — saved as files for next time.

For how a palette pairs with a style, go back to the three relationships in [Colour Systems](/2026/12/23/color-system-three-palettes/); to put a stylised character into a scene, the scene piece in this series covers it.

---

## Where this series goes next

- **Material and reflection**: painting metal, glass and cloth;
- **Night and neon**: arranging three light sources in a low-light scene;
- **Portfolio and layout**: turning a set of drawings into a book you can send out;
- **Brushes, advanced**: pairing texture brushes with custom shapes into one set;
- **Storyboard**: one shot told on a single page.

Tell me which one you want first and it gets the same treatment.
