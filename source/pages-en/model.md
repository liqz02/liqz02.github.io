---
title: "Pose a Figure: A Drawing Mannequin in the Browser"
date: 2026-12-28 10:00:00
lang: en
permalink: model/
author: liqz02
sidebar: false
---

The hardest part of drawing people is not detail; it is pose and light. With no model to look at you invent from memory, and invented shoulders are always level and invented light always comes from dead ahead. So the mannequin now lives on this site: a wooden figure you can pose freely, with light you can move, raise and soften — turn it a few degrees and you have a new reference.

Everything below runs live in your browser. Nothing is uploaded, and no model file is downloaded.

<div class="dp-wide">
<div id="mm"></div>
</div>
<link rel="stylesheet" href="__ASSET_ROOT__model-app/model.css">
<script src="__ASSET_ROOT__model-app/vendor/three.min.js"></script>
<script src="__ASSET_ROOT__model-app/model.js"></script>

## The first ten minutes

1. **Pose an uneven stance.** Click *Weight*: the shoulder line and the hip line tilt against each other. Standing weight always falls on one leg, and those two lines disagree — that single fact keeps a figure alive, and it comes before any anatomy.
2. **Move the key light up and to the side.** Put azimuth near 40° and height near 45°, then watch where the terminator lands: across the bridge of the nose, under the cheekbone, around the collarbone. How much of the figure is in shadow is the tone of your whole drawing.
3. **Switch to 3/4 with orthographic on, and draw only the outline.** Orthographic has no near-large far-small, so proportions cannot lie. Measure the silhouette and the head-to-body ratio there, then go back to perspective for detail.

Ten minutes, three moves, one sheet — a complete loop of looking.

## Going a little further

- **Joint tree and sliders.** Each row on the left is a joint, hanging from the pelvis down to the ankles. Select one and the three sliders on the right are its bend, twist and swing, to the exact degree — use them when dragging will not land.
- **Drag the model directly.** Press and drag any part: it rotates as if you were pushing it, further drag means more rotation. `Ctrl+Z` puts one step back.
- **Shadow on the floor.** The shadow is the evidence of contact: whether the foot is planted, whether the body floats. It reads faster than the legs do. The ground is on by default, so the shadow always has somewhere to land; turn the ground off and the figure hangs in pure backdrop with only its mass to read.
- **Orthographic against perspective.** Use orthographic to measure head units and find the axis of symmetry; use perspective for actions with depth and for foreshortened hands and feet. They are two different looking tasks, not two styles.
- **Paper tone and dark room.** White, cream, grey, dark. The darker the field, the more the lit planes jump — for the sketch exercise of "catch the brightest patch", use the dark one.
- **Float it.** The *Float workspace* button in the top-left corner of the canvas is the obvious way in; Alt+F does the same. The whole workspace lifts over the page while the page dims behind it, so all three columns fit on a laptop at 90–100% zoom. Alt+F again, Esc, or a click on the dimmed page puts it back.
- **Save PNG.** Once the pose and light are right, click *Save PNG* and you get a reference image with no interface on it: print it beside your paper, or drop it next to your canvas.

## Build and the light handle

*Build* has five steps: child, teen, adult, slim, stout. It is not a uniform shrink — head, torso and limbs are scaled separately, so a child gets a big head on a short trunk and short legs, slim gets long limbs on a narrow body, and stout is the same height but thicker. Switching keeps whatever pose you are holding, re-frames the camera to the new height, and re-fits the pose to the current base: a child sitting on the stool neither sinks into it nor floats above it.

The *Light handle* makes the light visible: it sits in the direction the key light comes from. Drag it sideways to swing the azimuth, up or down to raise the height — the same two sliders, gripped directly, with the terminator and the cast shadow following live. Untick it when it gets in the way; it never appears in the exported PNG.

The fit itself is measured from the geometry: the underside of the pelvis together with both thighs when seated, the lowest point when standing, then a hair of clearance; after that the body is swept once more against the solid base and raised until nothing is swallowed — a sliver of air rather than a clip.

*Auto fit* is on by default, so changing the pose or the base drops the figure onto the floor or the seat by itself. Turn it off and placement is entirely yours; press *Fit to base* when you want it to settle back down.

## Animals (optional)

Four low-poly animals — dog, cat, rabbit, horse. They can share the stage with the figure, up to three of them, so four bodies in total. Click a name to add one, click its tag to take it away, *Clear* removes them all. They land on your left and right according to the side you are currently looking from (the third one goes to the back corner), always facing the figure so proportions are easy to compare, and they are lit by the same key, fill and floor shadow — so a figure-plus-animal composition can be practised in one go.

## Start over

When it has drifted past recognition, press *Reset all* in the pose card: standing, adult, ground on, no add-ons, default light, cream paper, front view, animals cleared, undo history wiped — a fresh sheet.

## Base and backdrop

The default is **ground mode**: there is a floor under the feet, the figure stands on it and the shadow has somewhere to land — the basic plate to draw on. The ground can be switched off, and then you get the completely empty field with the figure hanging in the backdrop, which is the cleanest way to study mass and light alone.

Stool, chair, stairs, platform and plinth are no longer alternatives to the ground: they are **props that sit on top of it**, in their own *Add-ons (optional)* row. Sit the pose on the stool or chair, put a single-leg stand on the stairs, raise the model onto the plinth for a head study, or stand on the platform when you want to read where the weight lands. *None* returns you to open ground — add and remove during a drawing without changing the scene.

You do not have to work out the height yourself: changing the pose or adding a prop aligns the figure once automatically — a seated pose lands on the seat, a standing one on the ground. **Fit to base** corrects it again after manual tweaks. Standing and walking rest on the feet; sitting and crouching rest on the pelvis — so pick Sit, then the stool, and the seat lands exactly under the hips instead of the figure ending up with its feet on the stool and its backside in mid-air.

Six backdrops: white, cream, grey and dark, plus a studio gradient and a cyclorama. The gradient is bright in the middle and falls off at the edges — the closest thing to a lit photographic backdrop. The cyclorama wraps a wall all the way round, so turning to the side or the back never shows an edge.

Everything about the light lives in one card. **Azimuth and height** set where the light is thrown from — which way the shadow falls, where the terminator lands. Key, fill and rim set the strength of the three lamps. **Brightness** is overall exposure, 0.35× to 2×; pull it to 0.7 for a cold night study. **Shadow soft** sets how wide the penumbra is: softer reads as overcast and bounced. Push azimuth to about 150° and drop the brightness, keep one lit plane only, and you have the cheapest black-and-white sketch there is.

## Why a mannequin and not a photograph

A photograph hands you folds, muscle, skin highlight — and at the start those details cover exactly what you need to judge: the direction of masses, the boundary of light, where the weight sits. The mannequin has one colour and nothing but cylinders and balls, so what remains in view is proportion and light. Get those right first and detail has somewhere to sit.

Its limits are worth stating: a mannequin will not teach you how muscle connects, how fingers curl naturally, or how cloth breaks. That comes from anatomy, from copying, from drawing people. It solves one thing only — **a model that never tires, never moves and does exactly what you say**, so the gap between "I want to draw this pose" and "I have nobody to draw" closes.

## Keep going

- [Figure drawing](/sketch/) — head units, feature placement, shoulder-to-hip relationship, all practised on a face with no expression.
- [Traditional Art](/traditional-art/) — the whole door into line, perspective, structure and texture.
- [Form and space](/sketch/) — get the cylinder, sphere and box right; every limb on this mannequin is made of those three.
- When you want free drawing on screen instead, go to the [sketchpad](/paint/).
