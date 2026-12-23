# Box Reveal

A native button expands or collapses its controlled details panel. Opening lifts the illustrated lid; reversing midway reverses the same motion instead of playing a separate animation. Escape closes and returns focus. Reduced-motion preference removes movement, keeping all content and state available.

## Install
Once a release is available, download the component archive and use `npm install ./bento-box-reveal-0.1.0.tgz`. No registry publication yet. Import `@brajesh31-dev/bento-box-reveal/box-reveal.js` and its CSS, and place the two local WebPs beside the demo (or adjust URLs).

## API
- `open`: read-only boolean
- `setOpen(boolean)`: returns whether state changed
- `bento-change`: bubbles once per actual state change with `detail.open`
- `aria-expanded` and `hidden` always match the current state.
- Match the button's `aria-controls` with a unique local panel ID.
