# Bento Chapter UI 🍱

A cooking-manga component collection for web developers. Each component does a real job and uses its own original ink-and-watercolor artwork to express the change in state. No franchise characters, remote media, framework or runtime dependency.

**Development in progress:** 50 components planned. Only components that pass the local interaction and visual tests will be counted.

## First chapter
- [Box Reveal](box-reveal/): accessible expandable details with a reversible bento lid.

- [Portion Scale](portion-scale/): illustrated serving-size calculator.

- [Pantry Chips](pantry-chips/): native ingredient multiselect and recipe filtering.

- [Recipe Tabs](recipe-tabs/): keyboard stage tabs with a continuous manga strip.

- [Heat Dial](heat-dial/): local preference range, draggable dial and optional generated sound.

- [Prep Queue](prep-queue/): illustrated reorderable task cards with undo.

## Local preview

Run `python3 -m http.server 8080` from this folder, then visit `http://localhost:8080`. Open individual demos or use the gallery. Registry staging and publication are deferred.

## Design
See [production roadmap](docs/roadmap.md). Each recipe control has a real, separately testable state model and reduced-motion behavior. Illustration never replaces the control's accessible name.

MIT code license. See individual asset notices.
