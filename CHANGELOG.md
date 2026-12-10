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
- Light surfaces step from inset through surface 3. Each higher step is lighter.
