---
title: "Digital Light: Three Lighting Setups on One Line Drawing"
date: 2026-12-18 22:10:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

Light on paper is a passive thing: whatever grey you lay down is the grey you keep. On a computer the problem inverts — everything can be changed, so nothing constrains you. The same line drawing can be lit from the left, from above or from behind and each version looks plausible, until the picture becomes a heap of highlights with a black hole where the shadow should be.

The solution is not more technique. It is to commit to a light before you paint. When the line art is done, the first job is one sentence: which side the key light comes from, how high it sits, and whether it is hard or diffused. Once that sentence exists, every stroke afterwards has a reason.

## 1. Build a lighting test sphere first

Beside the real picture, open a new layer, draw a sphere, give it a cast shadow, and finish it in greys only. Five minutes here saves two hours later.

Seven things must appear on that sphere: the lit plane, the highlight, the halftone, the terminator, the core shadow, the reflected light and the cast shadow — and inside the cast shadow, the occlusion and the penumbra. Miss one and your figure will miss the same one.

![The seven zones of light on a sphere: lit plane, highlight, halftone, terminator, core shadow, reflected light and cast shadow — the ruler you check any picture against](/images/digital-lighting-setups/sphere-light-terms.jpg)

## 2. Three layers are enough: ambient, key, fill

The cheapest digital setup is three layers, one job each:

1. **Ambient**: the base value of the whole picture, usually one faint cool or warm wash underneath, which decides whether it is morning or evening;
2. **Key**: the only directional source, which fixes the terminator and the direction of every shadow. One key light per picture — this is the hard rule;
3. **Fill and bounce**: the little light leaking into the shadow, always on the inner side of a mass near the ground.

Anything beyond those three is rendering, not lighting. Get the skeleton right and detail can go as far as you like.

The practical way to build it: flat base colour, ambient as a low-opacity gradient, and the key and fill as adjustment layers with masks. Then a revision means dragging a mask, not repainting pixels, and the cost of a change is nearly zero.

## 3. Hard or soft: is this beam a knife or a fog

Hard light has a crisp edge and a sharp shadow, and it comes from a small source: noon sun, a bare bulb, a flash. Soft light has a long transition and a blurry shadow, and it comes from a large source: an overcast sky, a window, a softbox.

On the same figure, hard light photographs bone and soft light photographs skin. Decide whether the beam is a knife or a fog before you start, and half of your material sense is settled.

One ratio is worth keeping: the larger the source, the softer the shadow edge; the further the source, the harder the shadow. Window portraits are easy to paint because the window is big and close.

## 4. What the blend modes are for

- **Multiply**: darkens. Best for shadows, because colour deepens instead of turning muddy;
- **Overlay / soft light**: raises contrast and saturation at once, good for a warm wash in the key direction;
- **Colour dodge / linear dodge**: highlights only, kept small — overuse looks like plastic;
- **Linear burn**: the heaviest occlusion, the thin line where the object meets the floor.

Never paint shadows with opaque black. Black wipes out the colour information underneath, and the shadow can never be rescued afterwards.

## 5. Three setups, three characters

- **45° key**: the safest. Volume, cast shadow and lit plane all present, which suits most figures and still lifes; the price is blandness, paid off with variation in edge hardness;
- **Rim light**: the lit plane almost disappears, leaving one contour and a little bounce. It cuts the information down to twenty per cent, which suits a back, a figure in a doorway, a scene that wants to stay quiet;
- **Top light**: the brow casts onto the eye, the base of the nose is the heaviest note, the jaw cuts the neck in two. Get those three and the pressure arrives by itself.

![A rim-lit portrait: the front is almost entirely dark, the contour carried by one lit hairline and the bridge of the nose, with a single bounce kept in the shadow — what "the shadow still holds information" looks like](/images/digital-lighting-setups/rim-light-portrait.jpg)

## 6. Three ways to paint a cast shadow

A cast shadow is not filler; it is part of the composition.

- **Hard shadow**: for a small, close source — stage light, a desk lamp — with a crisp edge;
- **Soft shadow**: for a large or distant source, fading outward from where the object touches the ground. Use a soft brush or blur, but never blur the whole thing at one radius;
- **Occlusion**: the very dark narrow band where object meets floor. Add it and the object finally sits down.

The direction must match the key exactly. Two pictures with shadows pointing different ways read as wrong long before anyone can say why. Shadow length also reports the height of the source: long shadow, low light; short shadow, high light. A window still life has a long shadow at ten and the shortest at noon.

## 7. Light ratio: how many stops apart

The ratio is the value gap between the brightest and the darkest point. Rough figures: soft daylight about two stops, indoor diffused light about three, rim and top light four or more.

To measure it, convert the picture to greyscale and sample the brightest and darkest points. Under two stops the picture goes grey; over five the shadow goes solid black. Want drama — widen the ratio. Want a picture you can look at for a while — keep one breath of light alive in the shadow.

A faster, rougher check is to squeeze the picture into five values: light, light-mid, mid, dark-mid, dark. If you can read seven or more, the mid-tones are scattered and the eye has nowhere to land.

## 8. Three bad habits

1. **Highlights everywhere**: too many and every material turns to plastic;
2. **Shadows in black only**: a shadow needs colour and bounce, or the form collapses;
3. **Bounce in the wrong place**: reflected light only lives on the inner side of a mass near the ground; put it elsewhere and you have invented a second source.

## Five checks

1. Does the picture have exactly one key light?
2. Do all the shadows agree with it?
3. Is there still one readable value inside the shadow?
4. Do the seven zones on your test sphere have counterparts on the figure?
5. In greyscale, how many stops separate lightest from darkest?

## How to practise

Week one: one sphere, three setups, only large masses and no detail. Week two: the same figure line art lit twice, 45° and rim, touching only the three lighting layers. Week three: take a film still, sample its ratio with the eyedropper, and push your own picture to the same number.

---

## Where this series goes next

- **Rough to finish**: one character through a complete workflow;
- **Three grading tools**: what curves, levels and saturation each actually do;
- **Screen to paper**: export, print, and the colour that shifts in between;
- **Materials and reflection**: metal, glass and cloth under one beam;
- **Night and neon**: how to keep a single key light when the scene has ten.

Say which one you want first and it gets written the same way.
