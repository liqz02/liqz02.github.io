---
title: "Material and Reflection: Painting Metal, Glass and Cloth"
date: 2026-12-23 16:30:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

Paint a metal cup with a grey gradient and it reads as plastic. Paint a piece of glass with a nest of white lines and it still reads as a film. Paint cloth with careful folds and it looks like crumpled paper. Most people assume the texture is wrong, so they hunt down material brushes, overlay noise, add grain — and it gets faker. Material is not texture. It is three destinations for light: how much bounces off, how much passes through, how much scatters. Fix those three ratios and texture becomes the last ten percent of the job.

Digital work has an advantage no other medium has here: roughness is a continuous number, mirror to matte is one slider, and the change is instant. So the order should be reversed — decide where the light goes, then set roughness, then add texture.

## 1. Split the light into three shares

Every surface does one of three things: bounces light back, lets it through, or scatters it. The ratio decides the identity of the material.

- **Metal**: almost nothing passes, reflection takes seventy percent or more, scattering is minimal. A metal's colour comes from what it reflects, not from itself;
- **Glass**: mostly transmission, a little reflection, almost no scattering. The difficulty is inside the glass, not on its surface;
- **Cloth**: neither reflects nor transmits much; everything scatters. Cloth has no true specular highlight, only value transitions.

Write the three percentages before you paint — metal 75/0/25, glass 15/80/5, cotton 5/0/95 — and you will not render three materials as the same "shiny thing".

![Five materials side by side — metal, glass, wood, fabric, stone — under one light: the differences come from the ratio of reflection, transmission and scattering, not from texture maps](/images/material-and-reflection/five-materials.jpg)

## 2. Metal: the highlight is the shape of the light

The classic error is drawing the metal highlight as a white dot. A real metal surface is a blurred mirror, and the highlight takes the shape of the source: a strip light leaves a strip, a window leaves a quadrilateral.

The method: give the metal an explicit environment — sky above, ground below, walls to the sides. On a metal sphere the shadow side is often brighter than the centre, because it is reflecting the bright floor. That is the most counter-intuitive rule and the one that instantly says "metal".

Roughness sets how sharp the reflection is. Polished metal keeps a clear reflection edge, blurring only 2 to 4 px; brushed metal stretches along one direction, sharp one way and blurred the other; cast iron has no mirror left at all, only value.

## 3. Glass: transparent does not mean colourless

Glass most often ends up looking like a white film laid on top. The essentials:

- **Darker edges**: light is absorbed more as it travels through thicker glass, so the contour runs about two steps darker than the middle;
- **The background must displace**: what you see through glass is shifted, inverted, compressed. A straight line crossing glass has to break once inside it;
- **Caustics**: light that passes through lands on the ground as a brighter, patterned patch. Without caustics glass always looks like plastic;
- **Reflection still applies**: the surface reflects too, roughly fifteen percent, at the brightest angle.

![A glass of water in strong light: the bright patch inside its shadow is the caustic, and it is what proves the material transmits](/images/material-and-reflection/glass-caustics.jpg)

## 4. Cloth: no mirror, only structure and scattering

The problem with cloth is never sheen; it is structure. Folds fall into three families: tube folds (curtains, sleeves), cone folds (radiating from a waist or a tie point), and stretch folds (the taut span between two fixed points).

Three steps are enough: lay three value bands (light, transition, shadow), soften the transition at each turn, then add one very narrow highlight only along the lit ridge. Do not paint fuzz to suggest fabric — handle the edge instead. A fuzzy edge is simply 5 to 10 px softer than a hard one.

![Cloth folds: three value bands plus a soft turn, no specular highlight anywhere, volume made purely by scattering](/images/material-and-reflection/cloth-folds.jpg)

## 5. Roughness is one dial that runs through all three

If you remember a single parameter, remember this one. Roughness decides how blurred the reflection is:

- 0.05: mirror, the environment is legible; polished metal, still water;
- 0.3: semi-gloss, reflection present but smeared; brushed metal, glazed ceramic;
- 0.6: weak reflection, just a wash of light; plastic, leather;
- 0.8 and above: matte, almost no reflection; cotton, painted wall.

Do not give each material its own painting method. Give each a different roughness and paint them all with the same value logic — that is what keeps six materials in one picture from arguing with each other.

## 6. Order: value, reflection, texture

Paint in three passes, and the order matters:

1. **Value blocks**: regardless of material, lay three value steps along the form — this decides whether volume exists;
2. **Reflection and transmission**: metal gets environment reflection, glass gets displaced background and darkened edges, cloth gets nothing extra;
3. **Texture**: scratches, weave, stains last. Texture is only ten percent of the read; if the first two passes are wrong, texture cannot rescue them.

A practical check: hide the texture layer. If the material is still identifiable, the structure is right. If it collapses into grey, you have been using texture in place of light.

## 7. Side-by-side test under one light

To confirm you can actually tell the three apart, run a test: one light, one background, three spheres (metal, glass, cloth), identical size. Put them side by side when done. If all three share nearly the same value logic and differ only in colour, the materials are not really separated. In a good version the metal has the sharpest highlight, the glass the darkest edge, and the cloth the softest transitions.

## 8. Three bad habits

1. **Using texture as material**: a noise overlay reads as metal only until you switch it off;
2. **Painting a specular highlight on cloth**: cloth has no sharp highlight; add a white dot and it becomes plastic;
3. **Glass with no displacement**: the background passes through unchanged, so the glass is just a translucent white layer.

## Five questions to check yourself

1. Have you written down the reflection / transmission / scattering ratio for this object?
2. Does the metal highlight match the shape of the light source?
3. Are the glass edges darker than the middle, and is there a caustic on the ground?
4. Do the cloth folds belong to the tube, cone or stretch family?
5. With the texture layer off, is the material still recognisable?

## How to practise

Week one: three spheres only — metal, glass, cloth — one light, one a day, forty minutes each. Week two: put all three into one still life and handle the reflections and occlusions between them. Week three: take a photograph and paint only material, no texture, then compare and note the differences.

For lighting setups, go back to the three-layer setup in [Digital Light](/2026/12/18/digital-lighting-setups/); to keep material colours coherent, the palette piece in this series covers it.

---

## Where this series goes next

- **Night and neon**: arranging three light sources in a low-light scene;
- **Portfolio and layout**: turning a set of drawings into a book you can send out;
- **Brushes, advanced**: pairing texture brushes with custom shapes into one set;
- **Storyboard**: one shot told on a single page;
- **Water and weather**: rain, fog and reflective water surfaces.

Tell me which one you want first and it gets the same treatment.
