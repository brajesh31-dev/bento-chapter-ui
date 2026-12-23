# Production roadmap

## Identity
Bento Chapter is an original cooking-manga kit: warm butter paper, vermilion lacquer, midnight ink, herb green and controlled watercolor details. A component belongs here because it makes an everyday web interaction easier to understand, not because it resembles food. Use separately authored artwork for decisive transitions, not decorative filler. No existing manga IP.

## Release gate
For each item: establish useful behavioral contract; design state and artwork; add standalone HTML/CSS/JS, WebP assets, README, MIT code/asset notice, package metadata, and independent browser tests. Validate desktop/mobile, reduced motion, keyboard/touch, state reversals and form integration where relevant. Inspect real rendered output. A component is counted only after tests and visual check. One genuine changed file per commit; no manufactured contribution activity. Pages via Actions; clean packages, single main branch after genuine CI, GitHub release with archives. No package registry staging until owner requests it.

## 50 target controls
| # | Component | Actual job |
|---:|---|---|
| 1 | Box Reveal | Expand/collapse a detail payload |
| 2 | Portion Scale | Scale recipe quantities from serving count |
| 3 | Pantry Chips | Multi-select ingredient tags with live filter |
| 4 | Recipe Tabs | Switch recipe stages with keyboard navigation |
| 5 | Heat Dial | Set a bounded stove-level preference |
| 6 | Prep Queue | Reorder tasks with keyboard and pointer |
| 7 | Simmer Timer | Pause/resume a monotonic countdown |
| 8 | Ingredient Swap | Select an alternative with quantity equivalence |
| 9 | Allergen Filter | Exclude marked items, communicate empty state |
| 10 | Recipe Search | Filter list with matched terms |
| 11 | Menu Navigation | Responsive landmark navigation |
| 12 | Season Picker | Select a time-of-year filter |
| 13 | Spoon Measure | Pick measurement unit and convert |
| 14 | Grocery Check | Mark and undo completed list entries |
| 15 | Flavor Balance | Allocate fixed total of flavor preferences |
| 16 | Fridge Slots | Assign items to finite storage slots |
| 17 | Table Planner | Select seat positions |
| 18 | Freshness Calendar | Choose dates with validated ranges |
| 19 | Meal Bookmark | Toggle persistent local favorites |
| 20 | Plate Compare | Drag image comparison with accessible slider |
| 21 | Pantry Edit | Validate editable quantity/label |
| 22 | Recipe Accordion | Independent disclosure groups |
| 23 | Order Stepper | Set bounded integer count |
| 24 | Shopping Budget | Compute remaining fixed budget |
| 25 | Quantity Split | Allocate exact quantity across recipients |
| 26 | Dish Gallery | Browse imagery with true next/previous |
| 27 | Chop Checklist | Mark required preparation checklist |
| 28 | Tea Strength | Set one-of-N brew preference |
| 29 | Kitchen Notice | Dismiss and restore local alerts |
| 30 | Recipe Rating | Accessible ordinal rating and clear |
| 31 | Tasting Notes | Edit and locally save notes |
| 32 | Recipe Export | Download actual JSON/CSV |
| 33 | Measure Range | Set constrained min/max |
| 34 | Menu Sort | Sort by prep time or name |
| 35 | Lunchbox Builder | Fill compartments with unique allowed items |
| 36 | Texture Select | Choose an allowed texture option |
| 37 | Recipe Proof | Review prior entries before confirmation |
| 38 | Ingredient Import | Parse local CSV with validation |
| 39 | Recipe Copy | Copy actual formatted text |
| 40 | Kitchen History | Restore earlier local selection |
| 41 | Diet Toggle | Real selection with native form state |
| 42 | Coupon Fold | Apply a valid local promo and calculate total |
| 43 | Course Breadcrumb | Navigate location hierarchy |
| 44 | Tray Tabs | Tabbed panel with content and focus |
| 45 | Storage Capacity | Enforce max volume and show remaining |
| 46 | Recipe Progress | Show actual completed step count |
| 47 | Pantry Date | Select expiry date with browser validation |
| 48 | Meal Plan Grid | Assign and swap meal slots |
| 49 | Batch Confirm | Confirm/undo local delete only |
| 50 | Recipe Print | Print a local recipe with dedicated print layout |
