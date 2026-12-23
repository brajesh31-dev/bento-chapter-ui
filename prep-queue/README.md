# Prep Queue

Reorder the four prep-task cards by dragging a grip onto another card, focusing a grip and pressing up/down, or using explicit move buttons. Real DOM order determines repeated `task` native FormData values. A dashed target indicates a pending drag without changing committed order. Escape cancels, Undo restores one committed move, and Reset returns the initial order. A FLIP transition animates actual moved elements; reduced motion disables it.

- `order`: a fresh array of ordered task IDs.
- `move(id,index)`: bounds-checked committed move; returns true only on change.
- `undo()`, `reset()`: restore previous or initial order.
- `bento-change`: one event per committed change with the current order.
- Focus remains with the moved task, or falls back to its reorder grip at a disabled boundary.

Package: `@brajesh31-dev/bento-prep-queue`; local archive until registry publication is authorized.
