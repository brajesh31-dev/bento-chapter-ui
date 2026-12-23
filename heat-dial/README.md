# Heat Dial

An illustrated **local preference** selector, not a hardware control. Drag or tap the painted dial, use the native 0–4 range, arrow keys, or step buttons. A code-rendered ink flame grows to match the exact selected setting and rotates in reverse when decreasing. Reset returns to Off and restores the optional sound checkbox. Audio is a synthesized click generated only after the user opts in, never a downloaded track.

- `level`: read-only integer 0–4.
- `setLevel(number, play=false)`: clamps and rounds; rejects invalid input; returns true on actual change.
- `bento-change`: bubbles once per effective change with level and label.
- Native FormData contains `heat`. The range provides keyboard and assistive technology support; the illustrated knob is an equivalent pointer interaction.
- Reduced motion disables transitions without altering state.

Package: `@brajesh31-dev/bento-heat-dial`; local release archive only until registry publication is authorized.
