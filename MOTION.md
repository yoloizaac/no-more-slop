# Motion lab

[Open the nine studies](https://yoloizaac.github.io/no-more-slop/?view=motion) or [watch the 50-second film](https://yoloizaac.github.io/no-more-slop/?demo=1). Use the first slider to stop on a frame. Use the second to change one part of the scene. The chain icon copies a link to that view.

## Where depth helps

The first edition has 21 word reveals, 27 landscapes, eight short explanations and ten motifs. We looked for a moment where a viewer could learn something by changing the angle. Three studies passed that test.

| Slide | Earlier edition | Revision | Try this |
| --- | --- | --- | --- |
| [04 · Fold](https://yoloizaac.github.io/no-more-slop/?view=motion&study=4&time=500&angle=0) | A small mark folded beside a word. | The sheet carries the ink. Adjacent faces share a hinge, so a stroke crossing the crease stays connected. | Change the fold angle halfway through. Then try eight wide letters in the gallery. |
| [57 · Floor plan](https://yoloizaac.github.io/no-more-slop/?view=motion&study=57&time=590&angle=0) | A route ended at a room label. | Desks, panels and walls rise from the same coordinates as the drawing. | Follow the microphone as the plan becomes a cutaway. |
| [61 · Find the cove](https://yoloizaac.github.io/no-more-slop/?view=motion&study=61&time=700&angle=0) | A small frame marked a patch of shore. | The chart and the model share one elevation field. A survey pin stays on the water as the cliffs rise. | Rotate the inlet. Look for the entrance on the sheltered side. |

The gallery keeps an **Earlier version** switch on these three slides. **Motion lab** compares each revision with the previous field edition. The library’s **Design review** reaches further back to the original source frames. These baselines differ.

A tilted benchmark bar would make lengths harder to compare. In the four Plotline decks, the map cells and figures still share a flat reading plane. The two marked cells need to stay easy to count. The side-on camera in the four neighbourhood walks lets the reader follow a window, a sock, a school door or a shop sign through several stops. An orbit would put those landmarks behind other objects.

## Six new studies

| Slide | Motion problem | What to watch |
| --- | --- | --- |
| [67 · Kingfisher](https://yoloizaac.github.io/no-more-slop/?view=motion&study=67&time=670&angle=-56) | How few marks can hold a recognisable silhouette? | The bill and the fish meet even as the coloured dots drift apart. |
| [68 · Shadow clock](https://yoloizaac.github.io/no-more-slop/?view=motion&study=68) | Can four unrelated parts cast a single image? | A moving lamp separates the pupil from the rest of the eye. |
| [69 · Island mail](https://yoloizaac.github.io/no-more-slop/?view=motion&study=69) | How do you change scale without losing the subject? | A lighthouse fills the frame. The edge of the paper reveals its size. The print joins five others. |
| [70 · Afterbeat](https://yoloizaac.github.io/no-more-slop/?view=motion&study=70) | What makes a word feel syncopated? | Turn on the speaker. The brush marks land first. Move Echo to change the gap between impressions and the answering notes. |
| [71 · Night service](https://yoloizaac.github.io/no-more-slop/?view=motion&study=71&time=1000&angle=50) | Where will two moving trains pass? | Read time from left to right and stations from top to bottom. Delay the blue train by three minutes. The crossing moves from 23:18 to 23:19:30. |
| [72 · Paper moon](https://yoloizaac.github.io/no-more-slop/?view=motion&study=72) | Which parts of a landscape have to move to suggest flight? | The near leaves pass quickly, the hills move slowly and the moon barely shifts. The crane’s wing tips follow the wrist. |

The train line and the island are fictional. Each train travels the full route in 36 minutes at the same constant speed. With departure times measured in minutes from 23:00, the first train covers `t / 36` of the route. The second covers `(t - delay) / 36` from the other end. The two fractions add to one at `t = 18 + delay / 2`.

## Motion references

The supplied 30-second reference uses a change of scale to turn a room into a screen around 00:09. At 00:17, dots resolve into a portrait. From 00:20 to 00:23, one print becomes a row of images in perspective. The new pieces borrow those transitions. All six postcards, the bird, the lettering and the score were made for this edition.

- **Follow a single object.** [Heer and Robertson’s research on animated chart transitions](https://sites.stat.columbia.edu/gelman/communication/HeerRobertson2007.pdf) and [Google Design’s account of shared elements](https://design.google/library/making-motion-meaningful) informed the choice to keep a single survey pin in view as the map tilts.
- **Let rhythm determine the marks.** [Evelyn Lambart and Norman McLaren’s painted film](https://www.nfb.ca/film/begone_dull_care/) and [Golan Levin’s history of audiovisual software](https://www.flong.com/archive/texts/essays/see_this_sound_old/index.html) suggested drawing the echoes in Afterbeat on a separate rhythm. The film uses a new score and original synthesised percussion.
- **Let the shadow be the subject.** [Harvard’s account of László Moholy-Nagy’s light sculpture](https://news.harvard.edu/gazette/story/2007/07/light-prop-shines-again/) describes an early experiment with mechanised light. In Shadow clock the moving parts and their projection occupy different halves of the image.
- **Turn a timetable into a picture.** A [Paris–Lyon train chart discussed at Stanford](https://graphics.stanford.edu/courses/cs48n-11/stanford-only/illust2.key.pdf#page=33) uses horizontal time and a vertical station list. Night service lets the reader change a departure and follow the intersection.

## Review and playback

The marks in **Design notes** are editorial judgments. Each study receives five marks out of five. Multiply their sum by four for a score out of 100. For a new piece without type, the first mark measures how clearly the subject reads. A new study has one assessment. Only work with a previous edition gets a pair.

The default still is the composed end frame. With reduced motion enabled you can inspect it immediately, step through time manually or opt into playback. This follows the principle in [W3C’s guidance on interaction-triggered motion](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions).

Each renderer in [pack-gallery/motion](pack-gallery/motion) receives a canvas context and a word. Its drawing function takes a time from 0 to 1 and a view from −1 to 1. A frame depends on those inputs, so seeking works in both directions. The gallery mounts one active canvas at a time. The print layout draws a settled frame for each study.
