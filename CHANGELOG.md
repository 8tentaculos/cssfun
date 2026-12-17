# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.4.2] - 2026-12-17

### Changed

- **Examples: the Rasti example loads Rasti 5.1.0.**

### Fixed

- **Production bundles built with esbuild no longer carry the development code**, such as the code that formats readable class names and CSS: esbuild kept it in them, never run but still shipped, because the development mode came from a constant shared between modules, which it does not follow. Vite, webpack and Rollup were not affected.

## [0.4.1] - 2026-12-11

### Changed

- **Docs: the package description mentions built-in themes.**
- **Examples: the Rasti example loads Rasti 5.0.1.**
- **Examples: the theme selector buttons show an emoji** in the Rasti, React and vanilla examples.

## [0.4.0] - 2026-12-01

### Changed

- **Breaking: the UMD bundles were renamed.** `dist/cssfun.js` and `dist/cssfun.min.js` are now `dist/cssfun.umd.js` and `dist/cssfun.umd.min.js`. Script tags and AMD loader paths (RequireJS `paths`) that reference them must be updated.
- **Breaking: the package is ESM-only.** The CommonJS build (`lib/`) is gone. `require('cssfun')` keeps working with the same named exports on Node 20.19+ and 22.12+, which load ES modules synchronously. A public subpath loaded through `require` now returns the module namespace, so `require('cssfun/css')` holds the function at `.default`. Internal deep imports (`cssfun/utils/…`) no longer resolve.
- **The module tree moved to `dist/esm/`**: the package entry and the public deep imports resolve to one ES module per source file under `dist/esm/`, next to the single-file bundles. `cssfun/StyleSheet`, `cssfun/css` and `cssfun/createTheme` keep working, with or without `.js`. The source maps of `dist/esm/` point to `src/` instead of embedding its code, and the development bundles in `dist/` no longer ship source maps.
- **Attributes whose value is `undefined` or `null` are left out of the `<style>` element**, which rendered them as `nonce="undefined"`. The `attributes` type accepts both values, so a value that may be missing, such as a CSP nonce outside a request, needs no check.

### Fixed

- **`toString()` escapes `<` and `>` in attribute values**, as `&lt;` and `&gt;`. The HTML serializer now escapes them in attributes, so the `<style>` tags rendered on the server match the ones the DOM produces again.
- **The default CDN file runs in the browser again**: `https://cdn.jsdelivr.net/npm/cssfun` served the CommonJS entry and `https://unpkg.com/cssfun` the ES module entry, neither of which loads in a browser. The `jsdelivr` and `unpkg` fields now point both to `dist/cssfun.umd.min.js`.
- **The CSP guide passed a `StyleSheet` subclass to `createTheme`**: `options.createStyleSheet` is called without `new`, so the example threw. It now passes a `css` helper built on the subclass. The guide also set the nonce on the prototype before rendering, which an async render lets a concurrent request overwrite: it now sets it right before `StyleSheet.toString()`, or reads it from the request context.

### Added

- **Linked stylesheets**: the browser no longer attaches a StyleSheet that a `<link>` lists in its `data-<prefix>-uids` attribute, so the output of `StyleSheet.toCSS()` can be served as a file without being attached again as `<style>` tags. `StyleSheet.getLinkAttributes()` returns those attributes for the registered StyleSheets, one per prefix. The SSR guide covers writing the file at build time, serving it from the server, and linking some StyleSheets while rendering others inline.
- **ES module bundles**: `dist/cssfun.esm.js` (development) and `dist/cssfun.esm.min.js` (production) are single files that run natively in the browser, for example through an import map.
- **Agent skill**: the reference for AI agents moved from `docs/AGENTS.md` to `skills/cssfun/SKILL.md`, an [Agent Skill](https://agentskills.io) shipped in the package. Install it with `npx skills add 8tentaculos/cssfun` or copy it from `node_modules/cssfun/skills/cssfun`.
- **Code splitting and CSP in the SSR guide**: what `StyleSheet.toString()` renders when modules load on demand, rendering the same styles for every page, the order of `<style>` tags and `@layer`, and setting a CSP nonce in the browser, which attaches the StyleSheets of modules loaded after the page.

## [0.3.0] - 2026-10-05

### Changed

- **Breaking: `prefix` no longer accepts a function.** Neither `options.prefix` nor a `prefix` member set by a subclass is called to resolve it any more: pass the resolved string. For a prefix that depends on runtime state, declare a getter on the subclass, or set `this.prefix` in `preinitialize`.

- `renderers` is resolved by `render` on every call, instead of once when the instance is created. The member keeps the form it was given — an array, method names, or a function returning them — rather than being replaced by the resolved functions, and changing it after the instance is created now takes effect.

- `getAttributes`, a private helper, was renamed to `getDecoratedAttributes`. The name now says it decorates `attributes` with the `data-<prefix>-uid` entry, rather than reading the `attributes` member. The TypeScript declaration, which previously exposed it, now marks it `private` as well.

- `attach` and `destroy` use the `registry` of the instance's class, and the static `toString`, `toCSS` and `destroy` the registry of the class they are called on (`this.registry`), instead of always `StyleSheet.registry`. A subclass that does not declare its own registry still shares the global one, so nothing changes for it. The static methods now need their class as `this`: a detached call such as `const { toCSS } = StyleSheet; toCSS()` throws.

### Fixed

- **TypeScript: a function assigned on the instance sees the subclass.** `Resolvable<T>` pinned `this` to `StyleSheet<any>`, so ``this.attributes = function () { return { nonce : this.appNonce }; }`` in a subclass failed with TS2339 even though the runtime calls it with that subclass. The alias no longer carries `this` on the instance, where TypeScript infers it from the assignment target; the options side keeps it in a second alias, since an option has nothing to infer it from.

### Added

- **A subclass can declare its own `prefix` as a static.** An instance falls back to the static `prefix` of its own class, rather than always to `StyleSheet.prefix`, which remains the global default. `options.prefix` still overrides it per instance.

    ```javascript
    class ScopedStyleSheet extends StyleSheet {
        static prefix = 'app';
    }
    ```

    The constructor reads `prefix` to generate the `uid` and the class names, so it cannot be an instance class field in a subclass — those are assigned after `super()` returns.

- **A subclass can declare its own `registry`.** Its instances are then collected apart from `StyleSheet.registry`, and its static `toString`, `toCSS` and `destroy` cover only them.

    ```javascript
    class WidgetStyleSheet extends StyleSheet {
        static registry = [];
    }
    ```

- **`prefix`, `attributes` and `renderers` can be getters on a subclass.** They are only defaulted when missing, so the getter is read rather than overwritten. A matching option is defined as an own data property, which shadows the getter instead of assigning through it — an assignment would throw if the getter has no setter.

- **TypeScript: `prefix`, `attributes` and `renderers` are declared on an interface merged with the class**, so a subclass can provide any of them as a getter — TypeScript rejects an accessor that overrides a member declared in a base class body. `renderers` now reads as `Resolvable<Array<string | RendererFn>>`, matching the form the member keeps at runtime, and `attributes` stays optional. In TypeScript the subclass form is a getter; a method overriding a declared property is a type error, though that form works in plain JavaScript.

- **TypeScript: `ResolvableOption<T>`**, exported from the package. Names the options-side form that takes either a value or a function returning it, called with the StyleSheet as `this`. `Resolvable<T>` keeps naming the same pair on the instance, without `this`.

## [0.2.0] - 2026-08-24

### Added

- At-rule statements: an at-rule key holding a plain value is rendered as `@rule prelude;`, with the prelude emitted as it is written.

    ```javascript
    css({
        '@import' : 'url("reset.css") layer(base)', // → @import url("reset.css") layer(base);
        '@layer' : 'base, components'               // → @layer base, components;
    });
    ```

    Object keys are unique, but an array value emits one statement per element, so a name can repeat — several `@import` rules, for instance. The same array form provides CSS fallback values for a property.

    ```javascript
    css({
        '@import' : ['url("reset.css")', 'url("theme.css") layer(base)'], // two @import rules
        root : {
            color : ['#eee', 'var(--bg)'] // color:#eee; color:var(--bg);
        }
    });
    ```

- Class names are now generated inside at-rule blocks as well as at the top level, so a class can be declared directly inside a `@layer` (or `@media`, …) instead of being declared empty at the top level. The same name used in several places shares a single class.

    ```javascript
    const { classes } = css({
        '@layer base' : { button : { color : 'black' } },
        '@layer theme' : { button : { color : 'blue' } }
    });

    classes.button; // the same class in both layers
    ```

- The TypeScript types follow both additions: `Styles` accepts a statement prelude, or an array of them, as an at-rule value, and the inferred `classes` type includes the class names declared inside at-rule blocks.

### Fixed

- Fixed `&` with no parent selector rendering the literal string `undefined` (e.g. `undefined:hover`). The missing parent is now treated as an empty string (`&:hover` → `:hover`).
- Fixed keys holding a plain value generating a class name that matched no rule.
- Fixed `toString()` emitting attribute names that are not legal HTML, which `setAttribute` already rejected on the DOM path.

### Security

- `StyleSheet.prototype.toString()` and `StyleSheet.toString()` now escape their output so it stays a single well formed `<style>` element: a `</style` sequence in the CSS is escaped as `\3c /style`, and attribute values are HTML escaped. Style rules built from data could otherwise inject markup into the server-rendered `<head>`.

    This only ever affected server-side rendering. The DOM path used by `attach()` is unchanged and was never affected, since it sets `textContent` and uses `setAttribute`.

## [0.1.0] - 2026-07-25

### Added

- TypeScript type definitions for the public API (`css`, `createTheme`, `StyleSheet`).
  - Bundled `.d.ts` files under `types/` and wired up via the `types`/`exports` fields in `package.json`.
  - CSS property autocomplete and type checking via `csstype`.
  - Class name inference from the styles object passed to `css()`.
  - Exported types: `CSSValue`, `CSSProperties`, `StyleRule`, `Styles`, `StyleSheetOptions`, `ThemeVars`, `ThemeDefinition`, `CreateThemeOptions`.
- npm provenance attestations for published packages (verifiable supply chain).
- `StyleSheet.preinitialize()` hook, run at the start of the constructor (no-op by default).
  - Override it in a subclass to run setup logic or define `prefix`, `attributes` or `renderers` before they are used.
- Function values for `prefix`, `attributes` and `renderers` (and their matching options).
  - Each may now be a function, called with the instance as `this`, to compute the value at runtime.

### Changed

- Documented TypeScript usage in the README (class name inference, CSS property autocomplete, exported types).
- Added type tests (`tsd`) to the `posttest` step so types are checked on every test run.
- Added test coverage for empty string values and CSS variables.
- Updated modules.
- **BREAKING:** Renderers now run in array order, each receiving the previous one's output (was reverse order). Reorder any custom `renderers`:

    ```javascript
    // Before
    css(styles, { renderers : ['renderStyles', 'parseStyles'] });
    // After
    css(styles, { renderers : ['parseStyles', 'renderStyles'] });
    ```

## [0.0.14] - 2026-03-30

### Changed

- Added tests for `createTheme()`: no-prefix behaviour (`cssVarsPrefix: null` and `''`) and custom prefix.

### Fixed

- Fixed `createTheme()` so CSS variables can be generated without a prefix.
  - Passing `options.cssVarsPrefix: null` or `options.cssVarsPrefix: ''` now correctly produces variables like `--color` instead of `--fun-color`.

## [0.0.13] - 2025-12-17

### Changed

- Added null value filtering in styles.
  - Properties with `null` values are now automatically filtered and not rendered in the CSS output.

- Added null value filtering in theme CSS variables.
  - CSS variables with `null` values in `createTheme()` are now filtered and not rendered.


- Added test coverage for null value handling in styles.
- Added test coverage for null value handling in theme CSS variables.

## [0.0.12] - 2025-12-09

### Changed

- Added `StyleSheet.toCSS()` static method.
  - Returns CSS string without style tags for external CSS files.

- Shorter class names in production.
  - Dev: `.fun-9qkk9s-root` (override with `StyleSheet.debug = false`).
  - Prod: `.f-9qkk9s-1`.

- Introduced build-time `__DEV__` flag.
  - Enabled by default in development.
  - Automatically stripped in production builds.
  - Runtime toggle via `StyleSheet.debug` remains available in development.


- Updated Node.js version to v24.
- Migrated to ESLint flat config (`eslint.config.js`).
- Added version bump script to automatically update CDN links in README and examples.
- Enabled sourcemap generation for all build outputs (CJS, ESM, and UMD formats).

### Fixed

- Fixed nesting of at-rules when using `@global`.
  - At-rules now maintain proper nesting structure within `@global` blocks.

## [0.0.11] - 2025-04-15

### Changed

- **BREAKING:** Renamed `shouldAddToDOM` to `shouldAttachToDOM`.
- Improved docs.

## [0.0.10] - 2025-04-15

### Changed

- Minor changes related to color schemes in `createTheme`.
- Minor changes in `css` arguments pass.
- Documentation.

## [0.0.9] - 2025-04-13

### Changed

- Exposed `this.shouldAddToDOM` so it can be overridden in subclasses.
- Added a registry check using `this.uid` to determine if a `StyleSheet` is already registered.
- **BREAKING:** `system` default color scheme option is now `light dark` for consistency with `color-scheme` property.
- Improved docs.

## [0.0.8] - 2025-04-06

### Changed

- Introduced stable class names generated using hashes.
- Replaced `id` with a data attribute for identifying style elements.

- **BREAKING:** Renamed the `id` property and `generateId` method to `uid` and `generateUid`, respectively.
- **BREAKING:** Removed the `attach` static method.

- Added comprehensive tests.
- Updated documentation for clarity and accuracy.

## [0.0.7] - 2024-10-08

### Changed

- Added nested global prefix.

    ```javascript
    css({
        root : {
            '@global a' : {
                color : 'black'
            }
        }
    }).toString();
    ```

    ##### Renders to:
    ```html
    <style id="fun-1">
        .fun-1-root-1 a {
            color : black;
        }
    </style>
    ```

## [0.0.6] - 2024-10-03

### Changed

- Migrated to ES6.
- Updated docs.

## [0.0.5] - 2024-09-26

### Fixed

- Fixed package exports for Node and bundlers.

## [0.0.4] - 2024-09-24

### Changed

- Improved code for `StyleSheet` parse and render.
- Improved `createTheme` code.

## [0.0.3] - 2024-09-22

### Changed

- Updated docs.
- Improved `parseStyles`.

### Fixed

- Fixed deep nested parent reference in `parseStyles`.

## [0.0.2] - 2024-09-21

### Changed

#### `StyleSheet`
- Made prefix for ids configurable as `options.idPrefix`.
#### `createTheme`
- Added `options.createStyleSheet` to configure `StyleSheet` creation. Defaults to `css`.
#### `StyleSheet`
- **BREAKING:** `StyleSheet.classPrefix` is now `StyleSheet.prefix`
#### `createTheme`
- **BREAKING:** `createTheme` is no longer a higher-order function. It now receives a themes object and an options object and returns a theme `StyleSheet`.
- **BREAKING:** Fixed CSS vars to use dashes for nested objects and preserve camelized keys. `{ palette : { backgroundColor : 'black' } }` will be transformed into `--fun-palette-backgroundColor` instead of `--fun-palette-background-color`.

## [0.0.1] - 2024-09-19

### Added

- Initial release.

[unreleased]: https://github.com/8tentaculos/cssfun/compare/v0.4.2...HEAD
[0.4.2]: https://github.com/8tentaculos/cssfun/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/8tentaculos/cssfun/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/8tentaculos/cssfun/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/8tentaculos/cssfun/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/8tentaculos/cssfun/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/8tentaculos/cssfun/compare/v0.0.14...v0.1.0
[0.0.14]: https://github.com/8tentaculos/cssfun/compare/v0.0.13...v0.0.14
[0.0.13]: https://github.com/8tentaculos/cssfun/compare/v0.0.12...v0.0.13
[0.0.12]: https://github.com/8tentaculos/cssfun/compare/v0.0.11...v0.0.12
[0.0.11]: https://github.com/8tentaculos/cssfun/compare/v0.0.10...v0.0.11
[0.0.10]: https://github.com/8tentaculos/cssfun/compare/v0.0.9...v0.0.10
[0.0.9]: https://github.com/8tentaculos/cssfun/compare/v0.0.8...v0.0.9
[0.0.8]: https://github.com/8tentaculos/cssfun/compare/v0.0.7...v0.0.8
[0.0.7]: https://github.com/8tentaculos/cssfun/compare/v0.0.6...v0.0.7
[0.0.6]: https://github.com/8tentaculos/cssfun/compare/v0.0.5...v0.0.6
[0.0.5]: https://github.com/8tentaculos/cssfun/compare/v0.0.4...v0.0.5
[0.0.4]: https://github.com/8tentaculos/cssfun/compare/v0.0.3...v0.0.4
[0.0.3]: https://github.com/8tentaculos/cssfun/compare/v0.0.2...v0.0.3
[0.0.2]: https://github.com/8tentaculos/cssfun/compare/v0.0.1...v0.0.2
[0.0.1]: https://github.com/8tentaculos/cssfun/releases/tag/v0.0.1
