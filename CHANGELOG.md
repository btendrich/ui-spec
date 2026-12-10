# Changelog

## 1.0.0

Unreleased.

First stable release of the UI specification and design tokens.

- Normative spec for a desktop app shell and an optional phone surface.
- Dark is the default theme. Light is fully specified. Switch with `data-theme` on `<html>`. The system preference applies only when an app sets `data-theme="system"`.
- Compact and comfortable density, switched with `data-density`.
- Warm neutral palette, one swappable accent, and shipped presets `teal`, `forest`, and `copper`. The focus ring is not the accent.
- Semantic status colors for success, warning, danger, info, and neutral, plus a pattern for app-defined statuses that each need a distinct hue and an icon.
- WCAG 2.2 AA contrast pairs for both themes, checked by `scripts/contrast.mjs`.
- Self-contained HTML samples.
- Alias tokens are declared again on `data-theme` and `data-accent`, so a nested scope resolves link, selected, disabled text, chart colors, and the sequential ramp.
- The nearest `data-theme` chooses accent colors. Light, then dark, then copper uses the dark copper. Dark, then light, then copper uses the light copper. An element that sets both attributes follows its own theme.
- Dense track rows may be 24px (`--ui-size-track-row`) when they are not the tap target and the keyboard can move through them. Table and list rows stay at 28px.
- The inspector stays a trailing column for lists, tables, and forms. A horizontal track view may dock it on the bottom, with its own height, resize, and persistence.
- The sidebar is optional. Seven or fewer top-level sections may live in the top bar.
- A section switcher is a normal `data-accent`. An accent may share a hue with a status only when that status always shows a word or an icon. The focus ring stays neutral.
- Shaded categories are one hue in several luminance steps, each with an ink that clears 4.5:1. The example is `--ui-color-shade-1` through `--ui-color-shade-6`.
- A conflict may overlay a status with an outline or a hatch. Two statuses may share the danger hue when both mean a person still has to act, and each has its own word and icon. A glossary may record "(manual)" and "(auto)".
- Dialogs add a workspace size for a two-pane tool.
- A dense editor may use a persistent undo stack, with `{mod}+Z`, instead of a per-action confirm. An action that notifies or messages another person still asks for a confirm.
- Light surfaces step from inset through surface 3. Each higher step is lighter.
