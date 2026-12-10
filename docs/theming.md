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

## Density

| Attribute | Default for | Body | Controls | Rows | Minimum target |
| --- | --- | --- | --- | --- | --- |
| `data-density="compact"` or omitted | Desktop | 13px | 28–36px | 28px | 28px |
| `data-density="comfortable"` | Phone | 16px | 44–48px | 48px | 44px |

An app **may** offer a per-user density toggle. It **must** persist the choice per user and **must** apply it by setting `data-density`. Touch surfaces **must** use comfortable density, or **must** otherwise keep input text at 16px and targets at 44px.

## Accent

An app has one accent. It **may** recolor a section by setting `data-accent` on that section. Shipped presets are `teal` (the default), `forest`, and `copper`. An app **may** add a preset by defining the whole group below, for both themes.

These tokens move together. The focus ring is not one of them.

| Token | Role |
| --- | --- |
| `--ui-color-accent` | Solid fill (primary button, selected mark) |
| `--ui-color-accent-hover` | Hover fill |
| `--ui-color-accent-active` | Active fill |
| `--ui-color-accent-contrast` | Text and icons on the solid fill |
| `--ui-color-accent-subtle` | Tinted surface (selected row) |
| `--ui-color-accent-fg` | Accent-colored text and links on a surface |
| `--ui-color-accent-border` | Accent boundary |

A new accent **must** meet the same contrast floors as the shipped presets, in both themes: contrast text at 4.5:1 on solid, hover, and active; solid at 3:1 against surface 0 and surface 1; `accent-fg` at 4.5:1 on surfaces 0–3; primary text at 4.5:1 on `accent-subtle`. Run `scripts/contrast.mjs` as the model and extend it for the new preset.

```html
<section data-accent="copper">…</section>
```

A custom preset sets the same seven custom properties, for dark and for light. Copy the shape of `[data-accent="copper"]` in `tokens/tokens.css`. Do not publish a preset until `scripts/contrast.mjs` (extended with that preset) passes.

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
- `{path.to.token}` is an alias. In CSS it becomes `var(--ui-…)`, so theme and density still cascade.

Groups follow the [W3C Design Tokens](https://www.designtokens.org/tr/drafts/format/) style: `$type`, `$value`, `$description`, and `$extensions`.

## What an app sets

```html
<html data-ui-spec="1.0.0" data-theme="dark" data-density="compact">
```

`data-ui-spec` names the contract version. It does not switch tokens.
