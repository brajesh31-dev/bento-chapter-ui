# Pantry Chips

Native checkbox ingredient tags filter real recipe entries with AND semantics: every selected ingredient must be used in a matching recipe. The panel reports no results explicitly and Clear restores defaults. The watercolor bowls lift and receive a stamped selection mark; reduced-motion users see the same state immediately.

- `selected`: ordered values from checked controls.
- `matches`: titles meeting the selected filter.
- `setSelected(string[])`: applies known selections atomically, rejects unknown values, returns true only when changed.
- `bento-change`: emitted once per effective change, with selected values and matching recipes.
- FormData uses repeated `ingredient` values.
- No external calls or persistent user data.

Package: `@brajesh31-dev/bento-pantry-chips`; install via the local release archive, registry publication deferred.
