# UI Spec

A portable, product-neutral UI specification and design-token system for desktop apps and, optionally, a phone surface. Version 1.0.0.

The spec is framework-neutral. Tokens are plain CSS custom properties and a JSON file in the [W3C Design Tokens](https://www.designtokens.org/tr/drafts/format/) style. Nothing here needs a build step to read or to drop into a page. The normative text is in [`docs/`](docs/README.md). Working samples are in [`samples/`](samples/index.html).

Dark is the default theme. Light is fully specified. Compact density is the desktop default. Comfortable density is the phone default. An app supplies one accent. The focus ring does not follow the accent.

## Use it

Pin the tag from `package.json`:

```json
{
  "dependencies": {
    "ui-spec": "github:btendrich/ui-spec#v1.0.0"
  }
}
```

There is no build. In a CSS entry:

```css
@import "ui-spec/tokens.css";
```

A bundler that does not read the `exports` map can import the file directly:

```css
@import "ui-spec/tokens/tokens.css";
```

The JSON file is `ui-spec/tokens.json` for tools that want the values without CSS.

Load the samples by opening `samples/index.html`. They link `tokens/tokens.css` and `samples/samples.css` and need no server, though a static server is fine.

## Declare the version

An app that follows this spec sets the contract on the root element:

```html
<html data-ui-spec="1.0.0" data-theme="dark" data-density="compact">
```

`data-ui-spec` is the version the app was built against. It does not switch a stylesheet. `data-theme` is `dark`, `light`, or `system`. `data-density` is `compact` or `comfortable`. Omit `data-theme` and the page stays dark. Omit `data-density` and the page stays compact.

Follow the system color scheme only by opting in:

```html
<html data-ui-spec="1.0.0" data-theme="system" data-density="compact">
```

`data-theme="system"` is the only value that listens to `prefers-color-scheme`.

## Versioning

Versions are [semver](https://semver.org), tagged `v1.0.0`, `v1.1.0`, `v2.0.0`. [`CHANGELOG.md`](CHANGELOG.md) records each tag.

| Change | Bump |
| --- | --- |
| Wording clarifications, sample fixes, contrast fixes that do not change a token value | Patch |
| New tokens, new optional guidance, anything an existing app can ignore | Minor |
| Renamed or removed tokens, or a changed **must** | Major |

An app on 1.x may take a minor update without a rewrite. A major update needs an explicit decision, and `data-ui-spec` moves to the new major.

## Check the tokens

`tokens/tokens.json` is the source. `tokens/tokens.css` is generated from it.

```sh
node scripts/build-tokens.mjs           # write tokens/tokens.css
node scripts/build-tokens.mjs --check   # fail if the CSS drifted
node scripts/contrast.mjs               # print ratios, fail under WCAG 2.2 AA, fail if docs/contrast.md drifted
node scripts/contrast.mjs --write       # refresh docs/contrast.md
```

From an installed package, the same check is the `ui-spec-contrast` command:

```sh
npx ui-spec-contrast
node node_modules/ui-spec/scripts/contrast.mjs
node node_modules/ui-spec/scripts/contrast.mjs --tokens ./app-tokens.json
```

`--tokens` deep-merges that JSON onto the shipped tokens and checks the result. It does not rewrite `docs/contrast.md`. The file can be a full token document or only the groups the app overrides. Pass `--tokens` to `node node_modules/ui-spec/scripts/contrast.mjs` or to `ui-spec-contrast` directly. `npx` may treat the flag as its own.

Text pairs must be at least 4.5:1. Large text and UI boundaries must be at least 3:1. The ratios are listed in [`docs/contrast.md`](docs/contrast.md).

## Samples

| Page | What it shows |
| --- | --- |
| [samples/index.html](samples/index.html) | Gallery |
| [samples/foundations.html](samples/foundations.html) | Swatches, shaded categories, type, space, radius, elevation, z-index |
| [samples/buttons-controls.html](samples/buttons-controls.html) | Buttons, fields, checks, chips |
| [samples/forms.html](samples/forms.html) | A form with validation, a dirty guard, and field widths |
| [samples/tables.html](samples/tables.html) | Sort, resize, selection, empty / loading / error |
| [samples/overlays.html](samples/overlays.html) | Modal, workspace dialog, confirm, popover, menu, toasts |
| [samples/app-shell.html](samples/app-shell.html) | Optional sidebar or top-bar nav, trailing or bottom inspector |
| [samples/mobile.html](samples/mobile.html) | Phone frame, tab bar, list, sheet, swipe |

Each page has a theme toggle and a density toggle. The choices persist in `localStorage` under `ui-spec.sample.*`.

`samples/mobile.html` sets `data-default-density="comfortable"` so the phone frame opens in the phone density. That attribute is sample-only. It is not part of the spec. An app sets `data-density`.

## Origins

The patterns were informed by an inventory of Maestro, a labor scheduler with a dense desktop desk and a phone employee app (a PWA and an iOS Capacitor wrapper). The palette here is new. Maestro is not named in the spec. A few inconsistencies that inventory turned up are settled here: one token layer instead of utility classes, a focus ring that does not follow the section accent, one word per concept in the glossary, one date shape and one time shape, one save rule, one confirm rule, a single z-index scale, and a right-hand inspector with a defined mobile fallback.
