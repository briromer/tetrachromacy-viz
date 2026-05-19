# Tetrachromacy Scrollytelling Viz — Brief v2

## Concept

A scrollytelling D3 piece that uses color perception as a lens on animal sensory worlds. The viewer starts as the reference point (human trichromacy), moves backward to simpler perception, forward to bird tetrachromacy, then rewinds to the evolutionary origin of vision itself. The geometry of color space — point → line → triangle → tetrahedron — is both the visual spine and the argument.

The piece argues that color is not a property of the world but a construction of the nervous system, and that the version humans experience is one solution among many — not the most primitive, not the most sophisticated, and arrived at through loss as much as gain.

Intended audience: scientifically literate, not specialist. Science communication tone. Portfolio piece targeting conservation/biodiversity/ocean tech orgs.

---

## Narrative Structure

### OPENING — The hook: purple doesn't exist
The opening line is the argument in miniature: **purple is not a color that exists in the world.**

The visible light spectrum runs from violet through blue, green, yellow, orange, to red — and stops. There is no wavelength of light that corresponds to purple or magenta. They appear nowhere in a rainbow. Purple is what the brain constructs when short-wavelength (blue) and long-wavelength (red) cones fire simultaneously with no medium-wavelength (green) signal between them. The visual cortex has no wavelength to report, so it invents a color to represent that cone ratio. It's a perceptual closure — the brain completing a loop that physics left open.

This is the piece's central argument, stated before any geometry: color is not a property of the world. It's a construction of the nervous system. And the construction varies — radically — depending on how many cone types are doing the building.

From here: short primer on rods vs cones (see below), then into Act 1.

### ACT 1 — You (Human Trichromacy)
- 3 cone types, peaks roughly at short/medium/long wavelength (~430nm, ~530nm, ~560nm)
- Color space = a **triangle**
- This is the anchor. Show the geometry, show a photograph in normal human color.
- "This is what you're used to. Hold onto it."
- Notable trichromats: humans, great apes, Old World monkeys
- The triangle should feel comfortable and familiar before it gets complicated

### ACT 2 — Going Back: The Dog (Dichromacy)
- 2 cone types
- Color space = a **line** — the triangle *folds down* to a line
- Reds and greens collapse into the same signal; the world resolves into blues and yellows
- Show same photograph filtered for dichromat perception
- "This was the default mammalian condition for 100 million years"
- Notable dichromats: dog, cat, horse, rabbit, raccoon, deer — nearly all non-primate placental mammals
- **Interesting exception:** some pinnipeds (harbor seals, elephant seals) appear to have a UV-sensitive cone paired with one visible-wavelength cone — a dichromat system on a completely different axis than the mammalian norm, possibly for detecting transparent prey against open water

### ACT 3 — Going Forward: The Bird (Tetrachromacy)
- 4 cone types, fourth peaks in UV (~370nm)
- Color space = a **tetrahedron** — the triangle *folds up into a solid*
- This is the emotional payoff. The tetrahedron is the first shape that requires 3D — it's a genuinely different kind of space, not just more of the same
- The UV channel has no human-perceivable analog. Certain surfaces — feathers, berries, flowers — reflect UV that birds see and we don't. We are looking at the same scene and perceiving different things.
- Show photograph with UV shimmer overlay on UV-active regions (see design notes below)
- Notable tetrachromats: most birds, turtles, many fish, many insects
- **Anchor example:** Blue tit (*Cyanistes caeruleus*) males have a UV-reflective crown patch used in mate selection — looks uniform yellow to humans, vivid and variable to other blue tits
- **Complication (brief):** Mantis shrimp have 16 photoreceptor types but their system likely operates more like a barcode scanner than a richer color space. More receptors ≠ richer experience. The relationship between receptor count and perceived richness is not linear — this prevents the piece from being naive about "birds see better than us"
- The tetrahedron should rotate slowly in 3D

### REWIND — Transition
Explicit narrative beat. The geometry visually collapses: tetrahedron → triangle → line → point → nothing. 

Text: "To understand how any of this evolved, we need to go much further back."

This rewind is both a structural signal and a second pass at the geometry — the viewer has now seen it twice, and it means more.

### ACT 4 — The Ancestors: Monochromacy and the Nocturnal Bottleneck
- 1 cone type (or none functional)
- Color space = a **point**
- Notable monochromats: bottlenose dolphin, harbor seal, elephant seal — almost exclusively marine. Water filters wavelengths with depth; color discrimination loses value. Monochromacy here is optimization, not deprivation.
- Also: some humans have achromatopsia (rod monochromacy) — rare, functional
- **The ancestor note:** Early mammals were almost certainly tetrachromats, like the reptiles they descended from. During the nocturnal bottleneck — ~100 million years when mammalian ancestors were small, nocturnal, and heavily predated upon — rod sensitivity mattered far more than color discrimination. Two cone types were lost. Primates later re-evolved a third through opsin gene duplication. Human trichromacy is a partial recovery from a loss, not a progression from simple to complex.

### ACT 5 — Before Color: Light and Dark
- No cones, or undifferentiated photoreception
- Color space = **nothing** — not even a point, because there is no space
- What exists: presence/absence of light, movement detection, rough directionality
- Notable animals: horseshoe crab (compound eye, narrow opsin range, studied extensively — Haldan Hartline won the 1967 Nobel Prize for work on its individual receptor cells), planarian flatworms (eyespots only), starfish (photoreceptors at arm tips, no centralized image formation), nautilus (pinhole eye, no lens, detects light direction)
- The geometry here is a void. Before the point, there is nothing to draw.
- "Vision didn't begin as a window on the world. It began as the ability to tell noon from midnight."

### CLOSING
Return to the human triangle. Same geometry as Act 1 — nothing has changed structurally. But it now sits inside a history: arrived at through loss, a 100-million-year nocturnal bottleneck, partial recovery, and 500 million years of evolutionary pressure before any of that.

The target emotional register is the **Overview Effect** — the phenomenon astronauts describe when seeing Earth from orbit. They don't learn new facts about the planet. But the relationship to it changes irreversibly. The information was always available; the perspective wasn't.

The viewer knew they were trichromat before they started. They know it differently now. The triangle is the same. The viewer isn't.

Closing line of copy should land this without stating it explicitly — the piece earns the conclusion, it doesn't announce it.

---

## Rods and Cones Primer
*(Short section in the opening, before Act 1)*

**Rods:** Single type. Handle low-light, high-sensitivity detection. Cannot distinguish wavelengths — they report brightness, not color. Concentrated in peripheral retina. Saturate in bright light. This is why you can sometimes see a faint star better by looking slightly to the side of it.

**Cones:** Come in multiple types, each with a different peak wavelength sensitivity determined by the opsin protein inside it. Require more light to activate. Concentrated in the fovea (center of the visual field). Color perception emerges from comparing the *ratio of activation* across cone types — a single cone cannot distinguish a dim long-wavelength light from a bright short-wavelength one. You need at least two to begin differentiating wavelengths at all.

**Opsins:** The photosensitive protein inside each photoreceptor that determines its wavelength sensitivity. Different opsin genes produce different cone peak sensitivities. The number of functional opsin genes an animal has sets the ceiling on the dimensionality of its color space. Birds retained ancestral opsin genes that mammals lost.

One key point for the piece: color discrimination is fundamentally *comparative*. It's not about detecting wavelengths — it's about detecting differences between cone responses. This is why dimensionality is the right frame.

---

## Design Decisions

### Geometry behavior
- **Point:** A single dot. Pulses faintly. Appears out of darkness.
- **Line:** Draws itself left to right. Colored as a gradient — blue/violet at left to yellow at right (dichromat-appropriate). ~430nm to ~560nm range.
- **Triangle:** Unfolds from the line — one vertex lifts off the line and the triangle opens. Fill with a CIE-adjacent chromaticity gradient. Should feel like the line gained a dimension, not like a new shape appeared.
- **Tetrahedron:** The triangle's apex lifts off the plane and folds upward into the third dimension. Slow continuous rotation. The fourth vertex should be rendered in a UV-proxy color — deep violet, clearly labeled as UV, clearly outside the visible triangle. Wireframe or lightly filled — solid fill obscures the structure.
- **Rewind:** Reverse the above animations in sequence. Should take about half the time of the forward build — snappier, purposeful.

### UV shimmer
- Do not attempt to show a UV color. There is no human-perceivable UV color.
- Instead: animate a shimmer, iridescence, or chromatic instability over UV-active regions of the bird photograph.
- Physically grounded: many UV-reflective bird feathers are structurally colored (color produced by nano-scale surface geometry, not pigment), so iridescence is accurate, not decorative.
- Implementation: SVG/canvas mask over UV-active regions + animated feTurbulence or hue-rotate filter. Keep it restrained — a signal, not a glitch effect.
- The shimmer should feel like something is *present but unresolvable* — the viewer should feel the limitation of their own perception, not just see a pretty effect.

### Photographs
- Same scene or same species shown across relevant acts
- Bird plumage is primary — blue tit or budgerigar, both have well-documented UV-reflective patches
- Flowers with UV nectar guides are a strong secondary option — UV photography of flowers is widely available under CC licenses
- Dichromat filter: Brettel/Viénot transformation matrix applied via canvas or SVG feColorMatrix
- One sentence in the piece acknowledging that the tetrachromat simulation is necessarily approximate — we are modeling a perception we cannot have

### Scroll behavior
- Each act: content locks (sticky) while geometry animates, then releases
- Viewer controls pace entirely — no autoplay, no timers
- Mobile: tetrahedron rotation simplified to isometric projection rather than interactive 3D

### Tone and aesthetic
- Dark background — color geometry reads against dark, and it signals serious/scientific over editorial
- Typography: weight and clarity, not decorative. The geometry and photographs carry the visual load; type should be precise and quiet.
- The piece should feel like it was made by someone who read the science, not someone who illustrated a Wikipedia article.

---

## Technical Spec

### Stack
- **D3.js** — geometry, color gradients, scroll-driven transitions
- **ScrollTrigger (GSAP)** or **Intersection Observer** — confirm preference before building
- Vanilla JS + D3, no framework requirement
- Single HTML file preferred for portability
- **Three.js** — optional, for tetrahedron rotation only. Adds a dependency but cleaner than manual 3D projection math if rotation needs to be smooth and interactive. Decide based on complexity tolerance.

### Geometry implementation
- Point: SVG circle, animated opacity/scale
- Line: SVG path with stroke-dashoffset animation
- Triangle: SVG polygon, vertices animated from line positions
- Tetrahedron: either Three.js scene (isolated canvas) or D3 with rotation matrix math (4 vertices, 6 edges, projected to 2D)
- Color the geometry with actual spectral approximations where possible

### Photo pipeline
- Source 1-2 CC-licensed photographs before writing code
- Dichromat simulation: established transformation matrices (Brettel/Viénot 1997)
- UV layer: canvas compositing with hand-drawn or threshold-based mask over UV-active regions
- The mask can be approximate and should be labeled as such

---

## References

- **Yong, Ed. *An Immense World* (2022)** — primary conceptual source. Chapters on vision, UV, magnetoreception, Umwelt.
- **Von Uexküll, Jakob. *A Foray into the Worlds of Animals and Humans* (1934/2010)** — original Umwelt theory.
- **Troscianko, J. & Stevens, M. (2015)** — "A practical guide to measuring and analysing animal colour and pattern using digital cameras." *Methods in Ecology and Evolution.* Methodological basis for photo simulation.
- **Endler, J.A. & Mielke, P.W. (2005)** — "Comparing entire colour patterns as birds see them." *Biological Journal of the Linnean Society.* Tetrahedral color space model.
- **Vorobyev, M. & Osorio, D. (1998)** — "Receptor noise as a determinant of colour thresholds." Receptor noise model standard in bird color research.
- **Brettel, H., Viénot, F. & Mollon, J.D. (1997)** — "Computerized simulation of color appearance for dichromats." *Journal of the Optical Society of America.* Standard dichromat simulation matrices.
- **Andersson, S. et al. (1998)** — "Ultraviolet sexual ornamentation as a primary mate choice cue in blue tits." *Proceedings of the Royal Society B.* Blue tit UV research.
- **Hartline, H.K. (1967 Nobel Lecture)** — horseshoe crab photoreceptor research.
- **Troscianko & Stevens ImageJ plugin** — open-source animal vision simulation tool: https://imagej.net/Animal_Colour_Appearance

---

## Assets to Source Before Building

- [ ] 1-2 CC-licensed photos: bird with documented UV-reflective plumage (blue tit or budgerigar preferred) — ideally with a paired UV photograph from research literature for reference
- [ ] 1 CC-licensed flower photo with UV nectar guides documented (UV flower photography widely available)
- [ ] Confirm scroll library: GSAP ScrollTrigger vs Intersection Observer
- [ ] Confirm Three.js for tetrahedron or pure D3 projection
- [ ] Brettel/Viénot dichromat matrices (available in published paper and multiple open-source implementations)
