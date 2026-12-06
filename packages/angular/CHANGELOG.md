# @fragiola/grid-layout-angular

## 0.2.0

### Minor Changes

- [#67](https://github.com/fragiola/grid-layout/pull/67) [`6e582d0`](https://github.com/fragiola/grid-layout/commit/6e582d0815b10077294a79b9dcda29b984046184) Thanks [@maurodesouza](https://github.com/maurodesouza)! - A layout item's `bounded` overrides the grid's for that item while it is dragged: `true` keeps it
  inside the root on an unbounded grid, `false` lets it leave a bounded one (its release then reports
  `outside`). `item.configure` sets it.

### Patch Changes

- [#72](https://github.com/fragiola/grid-layout/pull/72) [`1acd903`](https://github.com/fragiola/grid-layout/commit/1acd90325157be63f02874a1beb954a766e64e82) Thanks [@maurodesouza](https://github.com/maurodesouza)! - A gesture that a `drag`, `resize` or `drop-over` listener ends on its release's frame (the engine's
  `cancel-gesture`, or a model command of the app's) no longer commits its own command nor tells
  `drag-stop`, `resize-stop` or `drop` after the cancel. Under React StrictMode, the mount's
  `onLayoutChange` and `onBreakpointChange` are told once, not twice. Registering a drag handle no
  longer computes every item's box: the view is told only when an item gets its first handle or loses
  its last, and keeps its `rects` while neither the shown layout nor the geometry changed.
- Updated dependencies [[`6e582d0`](https://github.com/fragiola/grid-layout/commit/6e582d0815b10077294a79b9dcda29b984046184), [`1acd903`](https://github.com/fragiola/grid-layout/commit/1acd90325157be63f02874a1beb954a766e64e82)]:
  - @fragiola/grid-layout@0.2.0

## 0.1.0

### Minor Changes

- [#52](https://github.com/fragiola/grid-layout/pull/52) [`7867a03`](https://github.com/fragiola/grid-layout/commit/7867a03eeeb1598046d631ec06a642749fdab14d) Thanks [@maurodesouza](https://github.com/maurodesouza)! - The first release: the headless core (layout rules, a typed model with commands, and the engine that binds a draggable, resizable grid to the DOM), with composable, unstyled primitives for React, Vue and Angular.

### Patch Changes

- Updated dependencies [[`7867a03`](https://github.com/fragiola/grid-layout/commit/7867a03eeeb1598046d631ec06a642749fdab14d)]:
  - @fragiola/grid-layout@0.1.0
