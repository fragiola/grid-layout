<div align="center" id="top">
  <img src=".github/assets/cover.png" width="900" alt="Grid Layout" />

  <a href="https://fragiola.com/grid-layout/examples">Demo</a> &#xa0; | &#xa0; <a href="https://fragiola.com/grid-layout/docs/getting-started/introduction">Docs</a> &#xa0; | &#xa0; <a href="https://www.npmjs.com/package/@fragiola/grid-layout">npm</a>
</div>

<div align="center">
  <h1>Grid Layout</h1>
  <h3>Draggable, resizable grid layouts for React, Vue and Angular: all the behaviour, none of the CSS.</h3>
</div>

<p align="center">
  <a href="https://github.com/fragiola/grid-layout/fork" target="_blank">
    <img src="https://img.shields.io/github/forks/fragiola/grid-layout?" alt="Badge showing the total of project forks"/>
  </a>

  <a href="https://github.com/fragiola/grid-layout/stargazers" target="_blank">
    <img src="https://img.shields.io/github/stars/fragiola/grid-layout?" alt="Badge showing the total of project stars"/>
  </a>

  <a href="https://github.com/fragiola/grid-layout/commits/main" target="_blank">
    <img src="https://img.shields.io/github/commit-activity/m/fragiola/grid-layout?" alt="Badge showing average commit frequency per month"/>
  </a>

  <a href="https://github.com/fragiola/grid-layout/commits/main" target="_blank">
    <img src="https://img.shields.io/github/last-commit/fragiola/grid-layout?" alt="Badge showing when the last commit was made"/>
  </a>

  <a href="https://github.com/fragiola/grid-layout/issues" target="_blank">
    <img src="https://img.shields.io/github/issues/fragiola/grid-layout?" alt="Badge showing the total of project issues"/>
  </a>

  <a href="https://github.com/fragiola/grid-layout/pulls" target="_blank">
    <img src="https://img.shields.io/github/issues-pr/fragiola/grid-layout?" alt="Badge showing the total of project pull-requests"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/grid-layout" target="_blank">
    <img src="https://img.shields.io/npm/v/@fragiola/grid-layout?color=cb3837" alt="Badge showing the published package version"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/grid-layout" target="_blank">
    <img src="https://img.shields.io/npm/dm/@fragiola/grid-layout?color=cb3837" alt="Badge showing the package downloads per month"/>
  </a>
</p>

<p align="center">
  <a href="#dart-about">About</a> &#xa0; | &#xa0;
  <a href="#sparkles-features">Features</a> &#xa0; | &#xa0;
  <a href="#package-packages">Packages</a> &#xa0; | &#xa0;
  <a href="#inbox_tray-installation">Installation</a> &#xa0; | &#xa0;
  <a href="#wrench-usage">Usage</a> &#xa0; | &#xa0;
  <a href="https://fragiola.com/grid-layout/docs/getting-started/introduction">Docs</a> &#xa0; | &#xa0;
  <a href="#hammer_and_wrench-development">Development</a> &#xa0; | &#xa0;
  <a href="#memo-license">License</a>
</p>

## :dart: About ##

Dashboards, widget boards and bento layouts all need the same thing: items on a grid of columns and rows that people drag and resize, pushing each other out of the way and settling as they go. **Most grid layout libraries ship that behaviour glued to their own markup, handles and CSS, and leave the keyboard and right-to-left out.** 😩

**Grid Layout is a headless grid layout for draggable, resizable items.** It ships the behaviour, the accessibility and composable primitives for React, Vue and Angular, and no CSS, icons, handles or text. The state is exposed as `data-*` attributes and ARIA, so Tailwind, plain CSS, CSS modules or CSS-in-JS all work. You bring the styling. 🎨

**The keyboard (grab, move, resize, drop) and right-to-left layouts are built in, and every change to the layout is a command you can veto or rewrite**, from a drag, a key or your own code. A layout is plain data in grid units, so saving it is one callback. 🤖

&#xa0;

https://github.com/user-attachments/assets/a00a99ac-a009-4e62-a23f-52ce277bc27b

## :sparkles: Features ##

- :point_up_2: **Drag and resize**: one pointer path for mouse, touch and pen, eight logical resize sides and a placeholder where the item will land.

- :jigsaw: **Collisions that settle**: items push what they land on, then compact vertically, horizontally or not at all, with static items that never move.

- :keyboard: **Keyboard**: grab, move, resize and drop from the keyboard, with events to announce each step.

- :left_right_arrow: **Right to left**: a mirror, not a fork: the same layout data, with logical sides and gestures that follow what they show.

- :triangular_ruler: **Constraints**: bounds and size rules applied alike to the pointer, the keyboard, drops from outside and commands.

- :iphone: **Responsive**: breakpoints by the grid's own width, with columns and a layout for each.

- :inbox_tray: **External drop**: widgets from a sidebar, by pointer or keyboard, or files from another window dropped in as new items.

- :control_knobs: **A typed model**: every change is a command your middleware can refuse or rewrite, and `onLayoutChange` reports each committed layout once.

- :art: **Headless primitives**: `Root`, `Items`, `Item`, `ResizeHandle`, `Placeholder`, ... render only what you give them.

- :feather: **Light core**: framework-agnostic, with zero runtime dependencies: no drag library, no resize library.

## :package: Packages ##

| Package | Description | Version |
| --- | --- | --- |
| [`@fragiola/grid-layout`](packages/core) | Framework-agnostic core: layout rules (collision, move, compaction), typed model and commands, the engine. | <img src="https://img.shields.io/npm/v/@fragiola/grid-layout?color=cb3837" alt="@fragiola/grid-layout version"/> |
| [`@fragiola/grid-layout-react`](packages/react) | Composable React 19 primitives over the core, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/grid-layout-react?color=cb3837" alt="@fragiola/grid-layout-react version"/> |
| [`@fragiola/grid-layout-vue`](packages/vue) | The same primitives as Vue 3.5 components and composables, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/grid-layout-vue?color=cb3837" alt="@fragiola/grid-layout-vue version"/> |
| [`@fragiola/grid-layout-angular`](packages/angular) | The same primitives as Angular 22 attribute directives and injection functions, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/grid-layout-angular?color=cb3837" alt="@fragiola/grid-layout-angular version"/> |

## :inbox_tray: Installation ##

An app installs one package, the one for its framework: it brings the whole core with it.

```bash
# React
$ pnpm add @fragiola/grid-layout-react

# Vue
$ pnpm add @fragiola/grid-layout-vue

# Angular
$ pnpm add @fragiola/grid-layout-angular
```

* Peer dependencies: `react` and `react-dom` ^19, `vue` ^3.5, or `@angular/core` ^22 (standalone directives on signals, no zone.js needed);
* Every package is ESM only, and there is no stylesheet to import;
* The engine measures the DOM in the browser, while the model loads in plain Node (tests, a server). Give the root a `width` to render the items on the server ([Geometry](https://fragiola.com/grid-layout/docs/getting-started/geometry)).

## :wrench: Usage ##

A layout is an array of items in grid units: `x` and `y` are the first column and row, `w` and `h` the size in columns and rows. `Items` hands you each item to render; what goes inside is yours.

```tsx
import { GridLayout, type Layout } from "@fragiola/grid-layout-react";
import { useState } from "react";

const start: Layout = [
  { id: "revenue", x: 0, y: 0, w: 4, h: 2 },
  { id: "orders", x: 4, y: 0, w: 4, h: 2 },
  { id: "visitors", x: 8, y: 0, w: 4, h: 2 },
];

export function Dashboard() {
  // Told once per committed change, never mid-gesture.
  const [layout, setLayout] = useState(start);

  return (
    <GridLayout.Root layout={layout} onLayoutChange={setLayout} cols={12} rowHeight={64} gap={[12, 12]}>
      <GridLayout.Items>
        {(item) => (
          <GridLayout.Item itemId={item.id} aria-label={item.id} className="card">
            {item.id}
            <GridLayout.ResizeHandle side="bottom-end" aria-label={`Resize ${item.id}`} className="corner" />
          </GridLayout.Item>
        )}
      </GridLayout.Items>

      {/* Where the held item would land. */}
      <GridLayout.Placeholder className="placeholder" />
    </GridLayout.Root>
  );
}
```

The same grid in Vue and Angular, the styling guides and the full API are in the [documentation](https://fragiola.com/grid-layout/docs/getting-started/introduction). Every example runs live on [fragiola.com](https://fragiola.com/grid-layout/examples).

## :hammer_and_wrench: Development ##

Requires [Node](https://nodejs.org) 24 or newer and [pnpm](https://pnpm.io) 11.

```bash
# Clone this project
$ git clone https://github.com/fragiola/grid-layout

# Access
$ cd grid-layout

# Install dependencies
$ pnpm install

# Playground on http://localhost:5173: every example live
$ pnpm dev

# Lint + format, and the source layout
$ pnpm check
$ pnpm typecheck

# Unit and component tests
$ pnpm test

# Build every package
$ pnpm build

# The packed packages: publint, attw and a smoke app per adapter
$ pnpm check:package

# End-to-end tests (Playwright)
$ pnpm e2e
```

Contributors and agents: read [AGENTS.md](AGENTS.md) first.

## :memo: License ##

This project is licensed under the MIT License. For more details, please refer to the [LICENSE](LICENSE) file.

Its behaviour follows [React Grid Layout](https://github.com/react-grid-layout/react-grid-layout) by Samuel Reed (MIT), a study reference; its notice is in the same [LICENSE](LICENSE) file.


Made with :heart: by <a href="https://github.com/fragiola" target="_blank">Fragiola</a>

&#xa0;

<a href="#top">Back to top</a>
