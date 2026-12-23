# Portion Scale

A native range control and increment/decrement buttons set integer servings from 1–8. The illustrated measuring bowls show the calculated quantities in grams; their little fill rules change with the actual scale. Keyboard arrows, touch slider, disabled endpoints, local reset, and native FormData are supported. No remote calls.

- `servings` exposes current integer.
- `ingredients` returns a fresh object with scaled grams.
- `setServings(number)` clamps and rounds; invalid input is rejected. Returns true only on a change.
- `bento-change` emits the complete changed servings and ingredient quantities.
- Reduced motion preserves all calculations without transitions.

Package metadata: `@brajesh31-dev/bento-portion-scale`. Install using the local archive after release; public npm publication deferred.
