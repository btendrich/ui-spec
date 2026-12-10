# Theming

## Themes

Dark is the default. Light is a complete theme of equal quality, not an inverted afterthought.

Set the theme on `<html>`:

| Attribute | Result |
| --- | --- |
| omitted, or any value other than the three below | Dark |
| `data-theme="dark"` | Dark, including on a nested element that must reset to dark |
| `data-theme="light"` | Light |
| `data-theme="system"` | Follow `prefers-color-scheme`. Meaningful on `<html>` only |

The system preference is honored only when the app opts in with `data-theme="system"`. The token file does not switch themes on its own.

Both themes set `color-scheme` so native controls match.

A nested element **may** set `data-theme` to reset that subtree. `data-theme="dark"` inside a light page restores the dark semantic colors. `data-theme="light"` inside a dark page applies the light colors. Alias tokens are declared again on those selectors. A custom property inherits its computed value, so an alias that lived only on `:root` would keep the ancestor's color. The repeated declaration makes `var()` resolve in the nested scope. This covers `--ui-color-link`, `--ui-color-selected`, `--ui-color-text-disabled`, `--ui-color-text-placeholder`, `--ui-color-chart-*`, and `--ui-color-viz-seq-*`.

`data-theme="system"` stays on `<html>`. A nested element uses `dark` or `light`.

## Density

| Attribute | Default for | Body | Controls | Rows | Minimum target |
| --- | --- | --- | --- | --- | --- |
| `data-density="compact"` or omitted | Desktop | 13px | 28–36px | 28px | 28px |
| `data-density="comfortable"` | Phone | 16px | 44–48px | 48px | 44px |

Table rows, list rows, and buttons keep those minimums. A dense track or timeline row **may** use `--ui-size-track-row` (24px) when all of these are true:

- The row is a horizontal schedule or timeline grid, not a table or a list.
- The row is not the primary tap target on a touch surface. The action lives on a control that meets the target minimum, or in the inspector.
- Keyboard navigation moves through the rows. Arrow keys are enough. See [Tables](tables.md) and [Layout](layout.md).

If the row itself is what a person taps, use `--ui-size-row`.

An app **may** offer a per-user density toggle. It **must** persist the choice per user and **must** apply it by setting `data-density`. Touch surfaces **must** use comfortable density, or **must** otherwise keep input text at 16px and targets at 44px.

## Accent

An app has one accent. It **may** recolor a section by setting `data-accent` on that section. A module or section switcher is that use: choosing a section sets `data-accent` for that subtree. Shipped presets are `teal` (the default), `forest`, and `copper`. An app **may** add a preset by defining the whole group below, for both themes.

These tokens move together. The focus ring is not one of them. `--ui-color-focus-ring` stays the ring in every section. An accent **must not** recolor it.

An accent **may** share a hue with a status only when that status always shows a word or an icon in the same view. A bare fill is not enough. If the status can appear as color alone, the accent uses a different hue. See [Foundations](foundations.md#app-defined-statuses).

| Token | Role |
| --- | --- |
| `--ui-color-accent` | Solid fill (primary button, selected mark) |
| `--ui-color-accent-hover` | Hover fill |
| `--ui-color-accent-active` | Active fill |
| `--ui-color-accent-contrast` | Text and icons on the solid fill |
| `--ui-color-accent-subtle` | Tinted surface (selected row) |
| `--ui-color-accent-fg` | Accent-colored text and links on a surface |
| `--ui-color-accent-border` | Accent boundary |

A new accent **must** meet the same contrast floors as the shipped presets, in both themes: contrast text at 4.5:1 on solid, hover, and active; solid at 3:1 against surface 0 and surface 1; `accent-fg` at 4.5:1 on surfaces 0–3; primary text at 4.5:1 on `accent-subtle`. Run `npx ui-spec-contrast` as the model and extend it for the new preset. In this repo that command is `node scripts/contrast.mjs`.

```html
<section data-accent="copper">…</section>
```

`data-accent` recolors the accent group, `--ui-color-link`, and `--ui-color-selected` in that subtree. It does not change surfaces or status colors. The nearest `data-theme` ancestor chooses the accent values:

| Nesting | Accent values |
| --- | --- |
| Light page, dark panel, copper section | Dark copper |
| Dark page, light panel, copper section | Light copper |
| `data-theme` and `data-accent` on the same element | That element's theme |
| Accent with no `data-theme` ancestor | Dark, the default theme |
| `data-theme="system"` on `<html>` and a light preference | Light, until a `data-theme="dark"` descendant |

`tokens/tokens.css` expresses this with `@scope`. Each theme's accent rules apply from that theme until the next opposite `data-theme`. `:scope` covers an accent on the theme element itself. A plain `[data-accent]` rule is the dark default. The link and selected aliases are declared on the accent selector so the subtree does not keep the page accent.

A custom preset sets the same seven custom properties, for dark and for light, and repeats the link and selected aliases, in the default rule and in each `@scope`. Copy the copper rules in `tokens/tokens.css`. Do not publish a preset until `npx ui-spec-contrast` (extended with that preset) passes. In this repo that command is `node scripts/contrast.mjs`.

## Naming

Custom properties are `--ui-{group}-{name}`.

| Tier | Examples | Who uses it |
| --- | --- | --- |
| Primitive | `--ui-color-neutral-900`, `--ui-color-accent-teal-solid-dark` | Building a new accent or a chart ramp. Not used by components. |
| Semantic | `--ui-color-surface-1`, `--ui-space-3`, `--ui-font-size-body` | Components and app CSS |

There is no third component-token tier in 1.0.0. An app **may** alias a semantic token locally. It **must not** invent a color, a z-index, or a spacing step outside the scale.

In the JSON file:

- A token's `$value` is the dark theme and the compact density.
- `$extensions.mode.light` is the light value.
- `$extensions.density.comfortable` is the comfortable value.
- `{path.to.token}` is an alias. In CSS it becomes `var(--ui-…)`. The generator also repeats that declaration on `[data-theme]` and, when the alias points at the accent, inside each accent `@scope`, so the nearest theme resolves it.

Groups follow the [W3C Design Tokens](https://www.designtokens.org/tr/drafts/format/) style: `$type`, `$value`, `$description`, and `$extensions`.

## What an app sets

```html
<html data-ui-spec="1.0.0" data-theme="dark" data-density="compact">
```

`data-ui-spec` names the contract version. It does not switch tokens.

`data-default-density` is not a spec attribute. The phone sample uses it so that page opens comfortable before the visitor picks a density. An app sets `data-density`.
