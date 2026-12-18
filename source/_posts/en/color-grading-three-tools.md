---
title: "Three Grading Tools: What Curves, Levels and Saturation Each Actually Do"
date: 2026-12-18 22:50:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

Most people grade colour like this: the picture looks flat, so contrast goes to maximum; it looks grey, so saturation gets pushed; the result explodes and turns muddy, so another layer is added at reduced opacity, and it gets worse.

The cause is simple: three different tools are being used as one. They answer different questions — levels decide where black and white are, curves decide how the middle bends, saturation decides how loud the colour is. Separate the questions and the tools stop fighting.

## 1. Levels: set the black and white points

There is a histogram and three sliders. Black point on the left, white on the right, midtone in the middle.

What they do is tell the software how dark the darkest part should be and how bright the brightest. Drag each end to the edge of the histogram — up to the first bar, not past it.

The middle slider moves overall brightness: left lifts, right darkens. One levels pass per picture is enough; a second usually means levels is being used instead of judgement.

Learn to read the histogram while you are there: bars piled on the left mean plenty of shadow information, piled on the right means the picture is bright, and a hollow middle means the mid-tones are missing — which is what makes a picture look dirty. A histogram doesn't tell you what is beautiful, only how the data sits, and that alone kills half the misjudgements.

## 2. Curves: tone and colour in one place

A curve is a mapping from input to output. An S-shape adds contrast, bowing upward lifts, bowing downward darkens.

The genuinely useful part is the single channel. Switch to red, lift the whole curve and the picture leans red. In the blue channel, lift the highlights a little and press the shadows a little, and you get the warm-highlight, cool-shadow split that reads as "cinematic" for almost no effort.

The rule for colour: move a segment of the channel, never the whole curve. Lifting the entire curve lays a colour cast over the picture, and a cast looks dirty.

Fewer anchors is better: one for the shadow, one for the midtone, one for the highlight. Go to seven or eight and the curve starts to fold back, and banding appears.

![Levels and curves side by side: on the left three sliders fix the black and white points, on the right anchors decide which range of tone is lifted and which is pressed down](/images/color-grading-three-tools/levels-and-curves.jpg)

## 3. The three saturations

- **Saturation**: overall intensity, one blunt cut, easiest to overdo;
- **Vibrance**: lifts the muted areas first and holds back the already-vivid ones, which is kind to skin;
- **Hue/Saturation**: adjust colour by colour, changing one hue only — pushing green toward cyan, for instance.

Order: vibrance first, then hue/saturation for local work, and only then consider global saturation. Reverse it and the skin blows out first.

A few usable judgements: pull skin reds slightly and bias them toward orange — pushing saturation turns faces into sunburn; push greens toward cyan and they gain class, toward yellow and they cheapen; keep the background one step less saturated than the subject and the picture gains depth immediately.

![The hue and saturation panel: H shifts hue, S changes intensity, B changes brightness, and the bar underneath lets you fence off one range — the reds inside skin, for example — and treat only that](/images/color-grading-three-tools/hue-saturation-wheel.jpg)

## 4. The order matters more than the numbers

A reusable sequence:

1. **Levels**: fix the black and white points and lock the dynamic range;
2. **Curves**: an S for contrast, then the warm–cool split;
3. **Hue/Saturation**: local corrections — skin, clothing, background separately;
4. **Selective colour**: adjust the cyan, magenta, yellow and black inside one colour for the last nudge.

One problem per step, and close the panel to look at the whole picture after each. The numbers serve the eye, not the other way round.

The sequence can be saved as an action or preset. Run it once, then adjust by eye; it saves half the time of starting from zero.

## 5. Adjust layers, not pixels

Every grade goes on an adjustment layer with a mask. Three reasons:

- Reversible: double-click and change it at any point;
- Local: where the mask is black, nothing changes — darken the background, leave the figure alone;
- Dialable: drop opacity to sixty per cent and the effect halves instantly, faster than retuning.

Changing pixels directly through Image > Adjustments burns the original colour. Three days later there is nothing to go back to but history, and history has long been cleared.

Masks work best with selections: select the figure, invert, fill the background black, and that layer's grade lands only on the background with no fringe on the figure.

## 6. Pick one dominant colour before grading

Grading is not adjusting every colour. It is deciding the picture's dominant colour first — usually more than sixty per cent of the image — and letting the rest vary around it in temperature and value.

How: sample the colour you like most, treat its hue as the reference; every other colour either leans toward it or toward its complement, and anything in between gets pulled down. What comes out is unified rather than "rich but scattered".

Once the dominant colour is set, leave the value structure alone. Move hue and saturation only; the moment you change lightness, the unity you just built falls apart.

## 7. Three bad habits

1. **Maxing the contrast**: an S pulled too hard gives dead whites and dead blacks, and squeezes the mid-tones out entirely;
2. **Global saturation**: push it overall and skin turns to plastic;
3. **Layering correction on correction**: five rounds later the picture is all noise and colour blotches.

## Five checks

1. Did levels get adjusted once?
2. Is the curve an S, or has it been tugged into a straight line?
3. Is the warm–cool split in shadow and highlight, or a wash over the whole image?
4. Is the saturation local, or pushed globally?
5. Is every grade on an adjustment layer, with a mask you can still edit?

## How to practise

Week one: three versions of one picture using levels only — bright, standard, dark — and compare the dynamic range. Week two: curves only, building a warm highlight and cool shadow, and write the numbers down. Week three: take an old picture and regrade it in the order levels, curves, local saturation, then put it beside the original.

---

## Where this series goes next

- **Screen to paper**: export, print, and the colour that shifts in between;
- **Character sheets**: keeping one character consistent across three views;
- **Scene and perspective**: four layers that put a figure inside an environment;
- **Colour systems**: how to build three palettes you can reuse;
- **Stylisation**: one line drawing, three styles, and what each one costs.

Say which one you want first and it gets written the same way.
