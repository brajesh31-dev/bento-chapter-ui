# Recipe Tabs

A keyboard-accessible three-tab recipe viewer. One continuous illustrated manga strip travels horizontally between actual stages and reverses across the same path. Stage text is a real tabpanel, not text baked into artwork. Home/End and left/right arrows support automatic activation; Previous/Next stop at the boundaries and move focus to the selected tab. Reduced motion removes the slide.

- `index`: read-only zero-based selected stage.
- `select(index, focus=false)`: validates integer range; returns true on actual change.
- `bento-change`: bubbles once per change with index and tab ID.
- The tabs reference unique panel IDs; do not duplicate IDs within the same page.

Package: `@brajesh31-dev/bento-recipe-tabs`; install via local release archive until public registry is authorized.
