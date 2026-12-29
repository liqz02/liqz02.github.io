---
title: "Animatic: Giving a Static Board a Sense of Time"
date: 2026-12-28 21:40:00
lang: en
author: liqz02
tags:
  - Modern Art
  - Digital Creation
  - Digital Painting
---

You finish a board, page by page, and every panel looks fine. You drop them onto a timeline in order, hit play, and the problems arrive at once: shots drag like slow motion, an action that needs two beats has only one panel, a mood gets cut away just as it starts. Nothing was drawn wrong — the stack of images was simply **never measured in time**. A static board answers "what do we see"; an animatic answers "for how long, and how does it move". The second is what decides whether the audience gets bored.

On a computer this is cheap: drag the panels onto a timeline, give each one a duration, add a sound track, and half an hour later you can see the pacing. Here is how to get it accurate.

## 1. Measure the voice before setting durations

Do not guess seconds; measure the lines. Working numbers:

- Chinese voice-over runs about 4.5–5.5 characters per second, so a 40-character line is roughly 8 seconds;
- English runs 2.5–3 words per second, so a 12-word line is about 4.5 seconds;
- Leave 0.3–0.6 seconds of breath between lines, and up to a second for a look.

Divide each line's length by the rate, get seconds, and write the number beside the panel. Do this and the total runtime is basically fixed, instead of "feels about right". If the script is not final, estimate an upper bound from the paragraph length and lean long — deleting seconds is easier than adding them.

## 2. The minimum hold for one image

Below this, nobody finishes reading; above it, they start waiting:

- **New information**: 1.5 seconds minimum (a face, a place, an action);
- **Repeat or continuation**: from 0.7 seconds, down to 0.5, but never more than three in a row;
- **Wide shot**: 2–3 seconds, the information load is high;
- **Close-up**: 1–1.5 seconds, little information but a lot of feeling;
- **Action shot**: 2–4 seconds, and a full action needs at least two panels;
- **Emotional shot**: 3–6 seconds, held by performance, not by cutting.

Alternate long and short inside a sequence. Five 1.5-second shots in a row and the audience starts counting beats. The test is simple: if the eye has to travel more than twice per second, the shot needs another half second.

## 3. Fix the total first, then divide

For work with a delivery length (a 60-second promo, a 90-second short), lock the total and work backwards:

- Opening 10–15%, development 50%, climax 15%, ending 20%;
- On a 60-second piece: 6–9 seconds opening, about 9 seconds climax;
- Give every shot its minimum hold first, then hand the surplus seconds to the climax and the emotional shots.

The reverse works too: give 20 shots 3 seconds each, then squeeze to 60 seconds, and you immediately see which shot was compressed into nonsense. Review after squeezing — the casualties are usually transitions, and too few transitions makes the whole thing jumpy.

![Panels laid along a timeline with a duration bar under each and an audio waveform beneath — first check whether the time is top-heavy, then argue about the drawings](/images/animatic-timing/animatic-timeline.jpg)

## 4. Movement does only three things

An animatic is not animation, so keep motion simple. Three moves are enough:

1. **Push**: scale the frame 5–10% for a sense of approach, used for emphasis;
2. **Pan**: shift 3–8% horizontally to reveal space, slowly — under 5% of frame width per second;
3. **Cut**: move nothing and change the image, the cheapest and often the strongest.

Above 15% zoom you see the resolution break down; too fast a shift looks like a slide deck. One motion per image, finished within two seconds, no back and forth. If a panel needs both a push and a pan, it is carrying two shots — split it.

## 5. Sound comes first

Reversing the order makes pacing far more accurate: put the voice-over or music on the track first, then stick the images onto it.

- Accents, drum hits and end-of-sentence pauses are natural cut points;
- Cut after the line lands, not on its last syllable — leave 0.2 seconds to react;
- Put the biggest change of scale on the beat before the chorus.

With no voice-over, record a scratch track. The voice can be bad; the timing is what matters. Cutting images against an empty track is editing with your eyes closed.

![Panels above, audio below, each panel aligned to a stretch of sound — with sound in place first, cut points have a reason](/images/animatic-timing/panels-over-audio.jpg)

## 6. Control motion with a dope sheet

Adjusting scale panel by panel wastes hours; keyframes are cheaper:

- One frame rate for the whole piece, 24 fps;
- Two keys per image: start and end;
- Ease in and out, never linear — linear reads as mechanical;
- Copy the easing curve between shots moving the same way, so the whole piece feels like one hand.

In Blender, AE or any editor's dope sheet, one row per property and one column per frame shows at a glance which panel is slow and which move is long. Box-select keys and drag them as a group; retiming is several times faster than nudging panels one by one.

![A dope sheet: one row per property, keys as diamond markers — every move on one timeline, so retiming is a drag, not a rebuild](/images/animatic-timing/dope-sheet-keys.jpg)

## 7. Export a small preview and watch it muted

- Export 960×540 mp4, no subtitles, a few dozen megabytes, so nobody waits to open it;
- Watch once muted: does the pacing hold, is any shot incomprehensible;
- Watch once sound-only: is the dialogue chopped, are the pauses long enough;
- Only then talk about colour and detail.

Send the preview the same day. Revising a board costs half an hour, revising a finished film costs three, and that gap is the whole point.

## Three bad habits

1. **Drawing everything before timing anything**: the panels were drawn for pictures, not for pace, and playback shows three too many and two missing;
2. **Three seconds for every shot**: uniformity is the absence of rhythm, and attention leaves at the third panel;
3. **Turning the animatic into a camera show**: push and pan on every image, and two minutes in the viewer is dizzy and the point is lost.

## Five questions to check yourself

1. Has every line been converted into seconds and written beside its panel?
2. Are there shots under 0.7 seconds, and more than three in a row?
3. Does the total sit inside the brief, with the climax holding the most seconds?
4. Does each image carry exactly one motion, within 15%?
5. Watched muted, is any shot still unreadable?

## How to practise

Week one: take a 300-character passage, convert the lines to seconds, and lay out ten shots inside 60 seconds. Week two: build the same passage twice, once at 3 seconds per shot and once allocated by content, and compare which flows. Week three: make a 30-second animatic with a scratch voice track and all three moves, export at 960×540, and have one person watch it — write down every question they ask.

For arranging panels in the first place see [Storyboard on One Page](/2026/12/23/storyboard-one-page/); for keeping light consistent between shots see [Digital Light](/2026/12/18/digital-lighting-setups/).

---

## Where this series goes next

- **Kit and hardware**: when to replace a tablet, a screen, a pen;
- **A personal page**: beyond the portfolio, one page that says how to hire you;
- **Batch renaming**: a few commands instead of an afternoon of clicking;
- **Weather and cloud**: six ways to paint the same sky;
- **Subtitles and layout**: placing type so it never covers a face.

Tell me which one you want first and it gets the same treatment.
