---
name: Secret Santa
description: A loud illustrated Christmas poster. One flat colour per screen, huge condensed capitals, and stickers you can grab and throw.
colors:
  red: "#ee2b24"
  green: "#0a7d4d"
  yellow: "#ffc933"
  cream: "#fff4de"
  ink: "#1c1410"
  tone-pink: "#ff9bb8"
  tone-sky: "#8fd3ff"
  tone-mint: "#8ee6b0"
  tone-peach: "#ffad66"
  tone-lilac: "#d4b3ff"
  tone-white: "#ffffff"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "min(29.5vw, 24svh)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 11vw, 9.5rem)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75"
  name:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(4rem, 15vw, 11rem)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75"
  countdown:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75"
    fontFeature: "tnum"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75"
  wordmark:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 75"
  lede:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.45
  note:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    lineHeight: 1.45
  input:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
  button:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 85"
  button-sm:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 85"
  label:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 800
    letterSpacing: "0.04em"
    fontVariation: "'wdth' 85"
  tag:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 800
    lineHeight: 1.2
    fontVariation: "'wdth' 85"
  marquee:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 800
    letterSpacing: "0.04em"
    fontVariation: "'wdth' 75"
rounded:
  pill: "999px"
  card: "1.6rem"
  field: "1.1rem"
  problem: "0.8rem"
spacing:
  gutter: "1.25rem"
  gutter-sm: "2.5rem"
  tag-gap: "0.75rem"
  form-gap: "1rem"
  card-pad: "1.5rem"
  column-gap: "4rem"
  form-column: "27rem"
  text-column: "46rem"
  page-max: "72rem"
components:
  screen-red:
    backgroundColor: "{colors.red}"
    textColor: "{colors.cream}"
  screen-green:
    backgroundColor: "{colors.green}"
    textColor: "{colors.cream}"
  screen-cream:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
  screen-yellow:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
  button:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.9rem"
    height: "3.75rem"
  button-red:
    backgroundColor: "{colors.red}"
    textColor: "{colors.cream}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.9rem"
    height: "3.75rem"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.9rem"
    height: "3.75rem"
  button-plain:
    backgroundColor: "transparent"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.9rem"
    height: "3.75rem"
  button-sm:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 1.2rem"
    height: "2.9rem"
  field:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.input}"
    rounded: "{rounded.field}"
    padding: "0.85rem 1.1rem"
    width: "100%"
  field-label:
    typography: "{typography.label}"
  name-tag:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 1.05rem"
  card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  problem:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.yellow}"
    rounded: "{rounded.problem}"
    padding: "0.5rem 0.9rem"
  marquee:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.marquee}"
    padding: "0.55rem 0"
    width: "100%"
  veil:
    backgroundColor: "{colors.yellow}"
    width: "100%"
---

# Design System: Secret Santa

## Overview

**Creative North Star: "The Poster You Can Play With"**

Every screen is a printed Christmas poster: one flat colour from edge to edge, a few words in enormous, heavy, narrow capitals, and colour illustrations stuck on top like stickers. Nothing is dark, nothing is glass, nothing is 3D. The page is loud on purpose, and almost everything on it moves or answers a touch: the letters of the title drop in one by one and jump under the pointer, the stickers bob on their own and can be grabbed, thrown and spun, buttons tilt, name tags pop in at an angle, and the whole poster changes colour as the room moves from one step to the next.

The system is small. Five colours (red, green, yellow, cream and a warm near-black ink), one typeface (Bricolage Grotesque, using its width axis), one stroke (3px of ink around anything you can press or type in), and one set of illustrations (Microsoft Fluent Emoji, "Color" style). Screens differ by which colour fills them, not by layout tricks. Copy is a handful of plain words per screen, set big enough to be the design.

This file records the shipped build after the user replaced the previous direction outright with: "Bold illustrated poster: no 3D, huge, loud, colourful type and flat illustration that animates everywhere". The earlier dark 3D night scene (glass pane, serif headings, one-question form) no longer ships and none of it is carried here. The direction contract in `.impeccable/surfaces/src-app-page-tsx.md` is older still (a pine-green room hosted by a 3D Santa face) and is stale. Wherever either differs from the code, the code is what is written here.

**Key Characteristics:**
- One full-bleed flat colour per screen; the colour changes with the step, over 0.6s, without a page load.
- Headlines in 800-weight, 75%-width uppercase capitals with 0.84 line height, sized to fill the screen.
- One word per headline in the screen's loud colour.
- A 3px ink outline on every control, field, name tag and card. No shadows and no gradients.
- Fluent Emoji colour stickers that bob, and can be dragged, thrown and spun.
- Spring motion with a visible tilt: things arrive rotated and settle a degree or two off straight.
- A plain form with every field visible, labels above, one button at the bottom.

## Colors

Four flat poster colours take turns as the background, and one ink does the outlines and the dark text.

### Primary
- **Santa Red** (`red`): the ground of the landing poster and of the reveal, the html background and the browser theme colour. It is the face of the draw button, and the loud word on cream and yellow screens.

### Secondary
- **Pine Green** (`green`): the ground of the "Start a room" form and of the screen after names are drawn.
- **Star Yellow** (`yellow`): the ground of the join screen and the wrap-up, the face of the default button and the default name tag, the veil that wipes between pages, the loud word on red and green screens, and the focus halo of a field.

### Tertiary
- **Person tones** (`yellow`, `tone-pink`, `tone-sky`, `tone-mint`, `tone-peach`, `tone-lilac`, `tone-white`): one per person in the order they joined, used as the fill of their name tag and of the pair tags in the reveal. All are light enough for ink text. Pink and sky also appear as confetti pieces.

### Neutral
- **Paper Cream** (`cream`): the ground of the lobby and of notices, the face of fields and the card, and the text colour on red and green. There is no pure white surface; white exists only as the seventh person tone.
- **Cocoa Ink** (`ink`): every outline, the text on cream and yellow, the marquee band, the face of the form's submit button, the problem chip, the focus ring and the selection background.

### Named Rules
**The One Colour Per Screen Rule.** A screen is one flat colour edge to edge, chosen from red, green, cream or yellow by setting its tone. There are no panels, bands or sections in a second background colour; the only things with their own fill are controls, fields, tags, the card, the marquee and the problem chip.

**The Tone Decides Rule.** A screen's tone sets three things together: ground, text and loud. Red and green take cream text and a yellow loud word. Cream and yellow take ink text and a red loud word. Do not pick text or accent colours separately from the tone.

**The Loud Word Rule.** The loud colour is for display lettering only: one word or one name inside a poster-set line, or a letter under the pointer. It is never used for sentences, labels or small text.

## Typography

**Display Font:** Bricolage Grotesque (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Bricolage Grotesque, the same family at normal width

**Character:** One variable grotesque doing every job by changing weight and width. Squeezed to 75% and set at weight 800 in capitals it is poster lettering; at 85% it is the voice of buttons, labels and name tags; at normal width and weights 500 to 700 it is short, sturdy sentences.

### Hierarchy
- **Display** (800, 75% width, uppercase, line-height 0.84, tracking -0.02em, balanced wrap): "Secret Santa" on the landing poster, sized from the viewport so it fills it: `min(29.5vw, 24svh)` stacked on a phone, `min(15.2vw, 38svh)` on one line from 1024px.
- **Headline** (same setting, `clamp(3.5rem, 11vw, 9.5rem)`): the one heading of a screen ("3 in the room", "Names are drawn", "That's a wrap"). Headings that share the row with a form step down (`clamp(3.25rem, 9vw, 8rem)` for "Start a room", `clamp(3rem, 8.5vw, 7.5rem)` for the invitation, `clamp(3rem, 9vw, 7rem)` for notices).
- **Name** (same setting, `clamp(4rem, 15vw, 11rem)`): a person's name as the event. The Santa's name when a gift opens, the names flicking past in the shuffle (up to 13rem), the person whose turn it is (up to 10rem), and in the card the person you are gifting (`clamp(3rem, 9vw, 5rem)`, in red).
- **Countdown** (same setting, `clamp(2.5rem, 6vw, 4.5rem)`, tabular figures): four two-digit numbers with the unit under each in 0.875rem bold capitals.
- **Title** (same setting, 2.25rem): the prompt on the closed card and the loading line.
- **Wordmark** (same setting, 1.5rem): "Secret Santa" at the top of a room, with "Santa" in the loud colour.
- **Lede** (700, 1.25rem, normal width): the one or two sentences under a headline. On the landing poster it grows to 1.5rem from 640px and is held to 19rem on a phone.
- **Body** (500, 1.0625rem, line-height 1.45): everything else. Status lines under buttons are 1.125rem at 600.
- **Input** (600, 1.125rem, line-height 1.35): what a person types.
- **Button** (800, 85% width, 1.2rem, uppercase, tracking 0.01em; 0.95rem on the small size).
- **Label** (800, 85% width, 0.9rem, uppercase, tracking 0.04em): above a form field.
- **Tag** (800, 85% width, 1.15rem, as typed, not uppercased): a person's name on their tag.
- **Marquee** (800, 75% width, 0.95rem, uppercase, tracking 0.04em): the running band.
- **Note** (500, 0.95rem, 85% opacity): one line under a field.

### Named Rules
**The One Family Rule.** Bricolage Grotesque is the only typeface. Contrast comes from its width and weight, never from a second font, and there is no italic.

**The Poster Setting Rule.** Display lettering is always the full recipe together: weight 800, 75% width, uppercase, line-height 0.84, tracking -0.02em. Do not use part of it (wide heavy capitals, or condensed lowercase) for a heading.

**The Few Big Words Rule.** A headline is two to four words and is sized so it is the largest thing on the screen. If the words need to be smaller than about 3rem on a phone to fit, there are too many words.

**The Flat Letters Rule.** Lettering is one solid colour. No outline, shadow or gradient on text.

## Layout

A screen is at least one viewport tall (`100svh`) and clips whatever hangs over its edge, so stickers can sit half off the poster. Content sits in a centred frame of at most 72rem with a 1.25rem gutter (2.5rem from 640px). Inside it, text is left-aligned and held to 46rem; nothing is centred except the shuffle and the reveal, which are staged in the middle of the screen.

The landing poster is exactly one viewport and does not scroll: the marquee band across the top, the title filling the upper part, stickers scattered over the middle, and the sentence and button at the bottom left. Stickers are placed by percentage of the screen and sized in `vmin`, so the composition scales with the viewport; a phone shows five and a laptop eight.

Where a screen has a form (start a room, join), from 1024px the headline takes the left column and the form a fixed 27rem column on the right, 4rem apart. Below that the headline sits above the form in one column and the form scrolls inside the screen. Form fields are 1rem apart; budget and date share a row.

Room screens stack with generous steps: the wordmark, then the headline 1.5rem below (2.5rem from 1024px), the lede 1.25rem under it, name tags 1.75rem under that with 0.75rem between tags, and buttons 2.25rem below with 0.75rem between them. Tags and buttons wrap.

On room screens the decorative stickers appear only from 1024px, at the right and bottom, clear of the text column. The reveal has no decorative stickers; the gift is the picture, in a band 34svh tall (never under 13rem), with the action held in a 5.5rem area below so the screen does not jump when the button changes.

## Elevation & Depth

Flat. There are no drop shadows, glows, blurs or gradients anywhere. Things are separated by colour and by the 3px ink outline, and stacking is literal: stickers sit above the title, content sits above stickers, a sticker being dragged comes to the front, and the veil covers everything.

The one use of `box-shadow` is as a second outline: a focused field gets a 4px halo in yellow (red on a yellow screen) around its ink border.

### Named Rules
**The No Shadow Rule.** Nothing casts a shadow, soft or hard. Lift is shown by scale and tilt while something is hovered or dragged, and it goes away when released.

## Shapes

Fat, friendly and outlined. Buttons and name tags are full pills (999px). Fields are well rounded (1.1rem), the card more so (1.6rem), the problem chip a little less (0.8rem). Everything pressable or typeable, and every tag and card, carries the same 3px solid ink border; the plain button draws it in the screen's text colour instead. There are no hairlines, dividers or rules.

Resting things are rarely square to the page: name tags sit at plus or minus 2.5 degrees, pair tags at 1.5, the card at 1.5, stickers at their own tilt, and a hovered button leans 2 degrees. Snow is plain round dots, 4 to 11px, in the screen's text colour at 55% opacity.

Illustration is one set only: Microsoft Fluent Emoji "Color" SVGs kept in `public/stickers` (MIT, credited in `public/stickers/CREDITS.md`). They are used as pictures at sticker size, from about 12 to 47vmin; the one small use is the 18px star between marquee phrases.

## Components

### Screen
The poster itself. Full-bleed, at least 100svh, overflow hidden, with a tone of red, green, cream or yellow that sets ground, text and loud colour. When the step changes inside a page the tone changes and the ground and text cross over 0.6s on `cubic-bezier(0.16, 1, 0.3, 1)`. Shipped assignment: landing red, start-a-room form green, lobby and notices cream, join yellow, names drawn green, reveal red, wrap-up yellow. Every screen carries the snowfall (22 dots falling for 9 to 19s each with a sideways drift).

### Buttons
Big outlined pills that lean when you reach for them.
- **Shape:** full pill (999px), at least 3.75rem tall, 0.5rem by 1.9rem padding, 3px ink border, label in the button setting. Small size: 2.9rem tall, 0.3rem by 1.2rem padding, 0.95rem label.
- **Default:** Star Yellow face, ink label. The main action on red, green and cream screens.
- **Red:** Santa Red face, cream label. The draw button in the lobby and the way out of a notice, both on cream.
- **Ink:** Cocoa Ink face, cream label. The full-width submit at the bottom of the form, and the main action on the yellow wrap-up.
- **Plain:** no face; label and border in the screen's text colour. Back, Hide, and sharing once drawing has become the main action.
- **Hover:** grows to 105% and leans -2 degrees over 0.25s on the overshoot curve `cubic-bezier(0.34, 1.4, 0.64, 1)`. **Active:** shrinks to 95% and straightens.
- **Focus:** the global ring, 4px ink at 3px offset.
- **Disabled:** 45% opacity, not-allowed cursor, no hover. A busy button is disabled and its label says what is happening ("Drawing…", "Joining…").
- A link that is the next step uses the same classes and leaves through the veil.

### Inputs / Fields
A plain form: every field visible at once, label above, nothing clever.
- **Style:** Paper Cream face on every tone, 3px ink border, 1.1rem corners, 0.85rem by 1.1rem padding, ink text at 1.125rem weight 600. Textareas do not resize.
- **Label:** above the field, 0.4rem away, in the label setting, in the screen's text colour.
- **Note:** one line under a field at 0.95rem and 85% opacity ("Only your Santa sees your address and phone.").
- **Focus:** no outline ring; the field leans -0.6 degrees and gains a 4px Star Yellow halo outside its border (Santa Red on a yellow screen).
- **Error:** one problem chip above the submit button says what is wrong in a sentence and clears when the person types. Fields do not change colour.

### Problem chip
Cocoa Ink block with Star Yellow text at weight 700, 0.8rem corners, 0.5rem by 0.9rem padding, announced as an alert. The same chip reports a failed room action and, smaller, a lost connection beside the wordmark.

### Name tag
A person as a sticker label. A pill with a 3px ink border filled with that person's tone, name in the tag setting, with "host" or "you" after it at 0.875rem and 70% opacity. Tags pop in from nothing at -20 degrees on a spring (stiffness 380, damping 18), rest at plus or minus 2.5 degrees alternately, and straighten and grow to 108% under the pointer. In the reveal the same tag holds a pair: giver, a 20px ink arrow, recipient, in the giver's tone.

### Card
The only container, and there is only one of it: the card that hides who you got. Paper Cream, 3px ink border, 1.6rem corners, 1.5rem padding, at most 26rem wide. Closed, it is a button with the rattling gift at 6rem beside a title-size prompt, resting at 1.5 degrees and growing to 104% on hover. Tapped, it turns over on its vertical axis on the pop spring and lands at -1.5 degrees with a confetti burst, showing the name in red display type, the address and phone, and two small buttons (copy, hide).

### Marquee
A Cocoa Ink band across the top of the landing screen only: five short phrases in cream marquee type separated by 18px star stickers, running left in a 28s loop. Decorative and hidden from assistive technology.

### Poster word (signature)
The title's letters are separate pieces. Each drops in from above its line at plus or minus 14 degrees, 0.05s after the one before, on a spring (stiffness 320, damping 17). Under the pointer a letter jumps up 9%, leans 7 degrees and turns the loud colour; pressed, it squashes to 85%. The word keeps its full text as its accessible name. Used for "Secret" and "Santa" on the landing poster.

### Sticker (signature)
A Fluent Emoji illustration placed absolutely on a screen, sized in `vmin` and given its own tilt. It pops in from nothing 60 degrees off on a spring (stiffness 240, damping 16) after the title, then bobs for good (11px of travel and 4.5 degrees of sway over 3.2s, each on its own phase). It grows to 112% under the pointer, can be dragged anywhere inside its screen and thrown (it coasts and bounces back off the edges), comes to the front at 120% while held, and spins a full turn each time it is tapped. Stickers are decoration and hidden from assistive technology. A sticker that is waiting to be pressed, the gift on the closed card and in the reveal, rattles instead of bobbing: still for most of 2.2s, then a quick shake of up to 7 degrees.

### Shuffle, reveal and confetti (signature)
- **Shuffle:** the first time a member sees the draw, the members' names flick past every 90ms in name-size loud type under "Drawing names" for 2s, then the screen settles. It plays once per room per browser.
- **Reveal:** the recipient's name (or "Your turn") as the headline, the gift sticker rattling at 30svh. When opened, the gift blows outward (to 180%, 20 degrees, 0.25s) and the Santa's name slams in from 320% and 14 degrees to rest at -4 degrees, with confetti. Each new turn swaps in on the pop spring from 60% and -6 degrees.
- **Confetti:** 70 paper pieces, rectangles and dots of 8 to 20px in yellow, cream, green, ink, pink and sky, bursting from the middle of their parent, rising, then falling and fading over 1.1 to 2s. Fired when the card turns over, when a gift opens and on the wrap-up.

### Veil (signature)
The page transition: a full-screen sheet of Star Yellow. On first load it starts covering the page and lifts upward over 0.7s by CSS alone. Leaving a page it drops from the top in 0.55s on `cubic-bezier(0.76, 0, 0.24, 1)`, the page changes behind it, and it lifts again. Screens inside a page do not use the veil: the old one leaves upward (50px, 1.5 degrees) and the new one springs up from 70px below at -1.5 degrees (stiffness 210, damping 22), or slides 60px over 0.5s on the landing page.

### Reduced motion
With the reduced-motion setting on, the veil is not rendered and navigation is immediate; bobbing, rattling, snowfall and the marquee stop; buttons, fields and screens change without transitions; and springs and slides follow the setting. Every step works without any of the motion.

## Do's and Don'ts

### Do:
- **Do** give each screen one flat colour from red, green, cream or yellow by its tone, and let the tone choose the text and loud colours.
- **Do** set headings in the full poster recipe (800, 75% width, uppercase, 0.84 line height) and size them to dominate the screen.
- **Do** colour one word or one name per headline with the loud colour.
- **Do** outline every button, field, tag and card with 3px of ink.
- **Do** keep forms plain: all fields visible, label above each, one full-width button below, one problem chip for errors.
- **Do** use only the Fluent Emoji "Color" stickers in `public/stickers` for pictures, sized large, tilted, and bobbing or rattling.
- **Do** make things arrive on springs, rotated, and leave them resting a degree or two off straight.
- **Do** let people play: stickers drag, throw and spin; letters jump; tags and buttons lean.
- **Do** write a few plain words per screen and let their size do the work.
- **Do** give every moving part a still state under reduced motion.

### Don't:
- **Don't** bring back anything from the earlier directions: no dark or night ground, no 3D scene, no glass or blur, no serif.
- **Don't** add shadows, glows or gradients, on surfaces or on lettering.
- **Don't** split a screen into bands or panels of a second background colour.
- **Don't** add a second typeface, or use part of the poster recipe on its own.
- **Don't** use the loud colour for sentences, labels or any small text.
- **Don't** add more container styles; the cream card is the only one, and it does not nest.
- **Don't** break the form into steps or hide fields behind a sequence.
- **Don't** mix in another illustration style.
- **Don't** use hairlines or dividers; separate with space, colour and the ink outline.
- **Don't** make any step wait on, or depend on, an animation.
