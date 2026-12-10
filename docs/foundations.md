# Foundations

Components use semantic tokens. Primitives exist so an app can build a new accent or read the neutral ramp. Exact contrast ratios for both themes are in [contrast.md](contrast.md). `scripts/contrast.mjs` fails if a pair drops below WCAG 2.2 AA.

## Color

The neutral ramp is warm gray. It is not a blue gray. Steps are primitives `--ui-color-neutral-0` through `--ui-color-neutral-1000`.

| Step | Hex |
| --- | --- |
| 0 | `#fefdfb` |
| 50 | `#f4f3f0` |
| 100 | `#e9e8e3` |
| 200 | `#d2d1cb` |
| 300 | `#adaba4` |
| 400 | `#88867e` |
| 500 | `#6b6961` |
| 600 | `#54534c` |
| 700 | `#3f3d37` |
| 800 | `#2a2924` |
| 900 | `#1b1b17` |
| 950 | `#12120f` |
| 1000 | `#0a0907` |

### Surfaces

Elevation is a surface step. Shadows reinforce it. They are not the only signal.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--ui-color-surface-0` | `#131310` | `#f1f0ec` | App canvas |
| `--ui-color-surface-1` | `#1d1c18` | `#f7f6f3` | Main content, cards |
| `--ui-color-surface-2` | `#262521` | `#fbfaf8` | Sidebar and raised groups |
| `--ui-color-surface-3` | `#35342f` | `#fefdfb` | Menus, popovers, dialogs |
| `--ui-color-surface-inset` | `#0f0e0c` | `#e4e3dd` | Field fill, recessed below the canvas |
| `--ui-color-surface-tooltip` | `#4f4d46` | `#23221d` | Tooltips |
| `--ui-color-skeleton` | `#2a2924` | `#d2d1cb` | Loading skeletons |
| `--ui-color-scrim` | `#0a0907b8` | `#0a0907b8` | Modal backdrop |

| Level | Surface | Shadow |
| --- | --- | --- |
| 0 | surface-0 | `--ui-shadow-0` (none) |
| 1 | surface-1 | `--ui-shadow-1` |
| 2 | surface-2, menus | `--ui-shadow-2` |
| 3 | dialogs | `--ui-shadow-3` |
| 4 | the topmost popover, when a shadow is needed above a dialog | `--ui-shadow-4` |

In both themes the elevation order is inset, then surface 0, 1, 2, and 3. A higher step is lighter. In dark theme that step does most of the work and the shadow is heavier. In light theme the steps stay distinct, and the shadow plus a hairline separate panels that sit close together.

### Text

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--ui-color-text-primary` | `#f3f2ee` | `#211f1a` | Body, titles, values |
| `--ui-color-text-secondary` | `#c0beb5` | `#4a4841` | Labels, secondary nav |
| `--ui-color-text-tertiary` | `#b0aea6` | `#55534b` | Meta, hints, placeholders |
| `--ui-color-text-disabled` | same as tertiary | same as tertiary | Disabled control text. Still 4.5:1. |
| `--ui-color-text-placeholder` | same as tertiary | same as tertiary | Placeholder text |
| `--ui-color-text-on-tooltip` | `#f3f2ee` | `#f3f2ee` | Tooltip text |

Disabled text **must not** be produced by fading a control with `opacity`. Opacity drops the text below 4.5:1. Disabled controls use the disabled text token, a surface-2 fill, and a subtle border, and they are removed from the tab order.

Every text token above is at least 4.5:1 on surfaces 0, 1, 2, 3, and inset, including when the hover or active overlay is composited on that surface. Large text uses the same tokens, so it clears 3:1.

### Borders

| Token | Dark | Light | Rule |
| --- | --- | --- | --- |
| `--ui-color-border-subtle` | `#3c3a34` | `#d9d6ce` | Dividers only. Not the sole boundary of a control. |
| `--ui-color-border-default` | `#7c7a72` | `#6b6960` | Inputs, secondary buttons, cards. At least 3:1 on surfaces 0, 1, 2, and inset. |
| `--ui-color-border-strong` | `#a19e96` | `#4f4d45` | Menus and any boundary that sits on surface 3. At least 3:1 on surfaces 0–3. |

Default border width is 1px (`--ui-border-width`). A strong emphasis border is 2px (`--ui-border-width-strong`).

### Focus

`--ui-color-focus-ring` is `#f6f5f2` in dark and `#1c1b15` in light. It does not change when the accent changes. It is at least 3:1 on surfaces 0–3. The ring recipe is in [Keyboard](keyboard.md).

### Accent

The default accent is teal. Forest and copper ship as section presets. Solids:

| Preset | Dark solid | Dark text | Light solid | Light text |
| --- | --- | --- | --- | --- |
| teal | `#19b79e` | `#021612` | `#097463` | `#f4fffc` |
| forest | `#40b262` | `#021408` | `#067132` | `#f4fff7` |
| copper | `#ed8735` | `#1c0d02` | `#974c00` | `#fff8f3` |

Hover, active, subtle, and foreground for each preset are in `tokens/tokens.json` under `color.accent`. The semantic tokens `--ui-color-accent*` point at teal until `data-accent` overrides them. See [Theming](theming.md).

### Semantic status

Each shipped status has the same slots: solid, hover, active, contrast (text on the solid), subtle (tinted surface), fg (text on surfaces and on subtle), border.

| Status | Meaning |
| --- | --- |
| success | Completed, connected, confirmed good |
| warning | Needs attention, not yet failed |
| danger | Failed, destructive, disconnected |
| info | Neutral information that is not the brand accent |
| status-neutral | A status with no special hue |

Warning's solid is gold with dark text in the dark theme, and deep amber with light text in the light theme. That is what lets the fill stay recognizable and still pass 4.5:1 in both themes. Do not assume status text is white.

Info is blue. The brand accent is not blue. Do not use info as the accent, and do not use the accent as a status.

### App-defined statuses

A set of statuses an app invents (a workflow, a record state) **must** follow this pattern:

1. Every status has a distinct hue and a distinct icon, except the danger pair in rule 2. Text or an icon is always present. Color is never the only signal.
2. Hues come from different categorical slots in [Data visualization](visualization.md), or from the shipped success / warning / danger / info hues. Two statuses **must not** share a hue. The exception: two statuses **may** share the danger hue when both mean a person still has to act, and each has its own word and its own icon.
3. If two labels are the same state at a different time ("confirmed" now, "completed" later), they share the hue and the icon. The label carries the tense. Record that in the [glossary](voice.md).
4. Each status defines, per theme, the same slots as the shipped statuses: subtle, fg, border, solid, contrast. Solid text is at least 4.5:1. `fg` is at least 4.5:1 on surfaces 0–3 and on subtle. The solid and the border are at least 3:1 on surface 1.
5. A source qualifier is the form the glossary records for that audience. An app **may** use "(manual)" and "(auto)". A second audience **may** omit them. See [Voice](voice.md).
6. A second fact on top of a status (a conflict, a warning) is an overlay, not a second fill. Use a 2px outline in the status border color, or a static hatch of 1px diagonal stripes in `--ui-color-border-strong` over the status fill. Keep the status word and icon. A pulse is not the overlay. The hatch and the outline stay visible when reduced motion is on.

An accent **may** share a hue with a status only when that status always shows its word or its icon. See [Theming](theming.md#accent). The focus ring stays off the accent.

## Typography

One system stack. No webfont.

| Token | Value |
| --- | --- |
| `--ui-font-family-sans` | `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` |
| `--ui-font-family-mono` | `ui-monospace, "SF Mono", "Segoe UI Mono", Menlo, Consolas, monospace` |

Mono is for identifiers, chords, and logs. Body text does not use it.

### Weights

| Token | Weight | Use |
| --- | --- | --- |
| `--ui-font-weight-regular` | 400 | Body |
| `--ui-font-weight-medium` | 500 | Labels, buttons, nav |
| `--ui-font-weight-semibold` | 600 | Section and page titles |
| `--ui-font-weight-bold` | 700 | Rare emphasis inside a sentence |

Do not use weight 800 or 900.

### Type scale

| Token | Compact size / line | Comfortable size / line | Role |
| --- | --- | --- | --- |
| `--ui-font-size-xs` / `--ui-font-line-xs` | 12 / 16 | 13 / 18 | Meta, table headers, hints |
| `--ui-font-size-sm` / `--ui-font-line-sm` | 13 / 18 | 15 / 22 | Compact body, buttons |
| `--ui-font-size-md` / `--ui-font-line-md` | 14 / 20 | 16 / 24 | Comfortable body, dialog copy |
| `--ui-font-size-lg` / `--ui-font-line-lg` | 16 / 22 | 18 / 26 | Section title |
| `--ui-font-size-xl` / `--ui-font-line-xl` | 20 / 28 | 22 / 30 | Page title |
| `--ui-font-size-2xl` / `--ui-font-line-2xl` | 24 / 32 | 28 / 36 | Display |
| `--ui-font-size-3xl` / `--ui-font-line-3xl` | 32 / 40 | 36 / 44 | Rare hero |

`--ui-font-size-body` is 13px compact and 16px comfortable. `--ui-font-size-input` matches body, and is 16px in comfortable density. On a touch surface, input text **must** be at least 16px even if the rest of the UI is compact. That is what stops iOS from zooming the page on focus.

Page titles use semibold and `--ui-font-tracking-tight` (−0.02em). Eyebrows **may** use `--ui-font-tracking-wide` (0.04em) with the tertiary text color. Do not set eyebrows in all caps unless they are a short product mark of one or two words.

### Numbers

Any column of numbers, times, or currency **must** set `font-variant-numeric: var(--ui-font-numeric)` (`tabular-nums lining-nums`).

## Spacing

The grid is 4px. `--ui-space-1` is one step.

| Token | px |
| --- | --- |
| `--ui-space-px` | 1 |
| `--ui-space-half` | 2 |
| `--ui-space-0` | 0 |
| `--ui-space-1` | 4 |
| `--ui-space-2` | 8 |
| `--ui-space-3` | 12 |
| `--ui-space-4` | 16 |
| `--ui-space-5` | 20 |
| `--ui-space-6` | 24 |
| `--ui-space-8` | 32 |
| `--ui-space-10` | 40 |
| `--ui-space-12` | 48 |
| `--ui-space-16` | 64 |
| `--ui-space-20` | 80 |
| `--ui-space-24` | 96 |

`--ui-space-half` (2px) is the only half step. It is for the focus offset and for optical alignment of an icon, not for layout margins. The 44px touch target and the 24px hit target are the other exceptions to the grid.

## Radius

| Token | Value | Use |
| --- | --- | --- |
| `--ui-radius-none` | 0 | Tables, full-bleed bars |
| `--ui-radius-sm` | 4px | Checks, small marks |
| `--ui-radius-md` | 6px | — |
| `--ui-radius-lg` | 8px | Menus, cards |
| `--ui-radius-xl` | 12px | Dialogs |
| `--ui-radius-2xl` | 16px | Phone cards, the top of a bottom sheet |
| `--ui-radius-full` | 999px | Chips, dots |
| `--ui-radius-control` | 6px compact, 10px comfortable | Buttons and fields |

## Shadows

Shadows are theme-specific. Use the elevation table above. Do not invent a new shadow.

## Z-index

These are the only z-index values. Nothing else gets an ad-hoc `z-index`.

| Token | Value | What sits there |
| --- | --- | --- |
| `--ui-z-base` | 0 | Default |
| `--ui-z-sticky` | 100 | Sticky headers, sticky columns, the footer if it is taken out of flow |
| `--ui-z-dropdown` | 200 | Menus, listboxes, select popups |
| `--ui-z-popover` | 300 | Popovers |
| `--ui-z-overlay` | 400 | Modal scrim and dialog |
| `--ui-z-toast` | 500 | Toasts, above dialogs so a failure is visible |
| `--ui-z-tooltip` | 600 | Tooltips |

When two layers share a token, the later node in the document paints on top. Do not add 1. A menu opened from inside a dialog stays inside the dialog so it is not trapped under the scrim. Top-level overlays portal to `document.body`. See [Overlays](overlays.md).

## Motion

| Token | Value |
| --- | --- |
| `--ui-duration-fast` | 80ms |
| `--ui-duration-base` | 140ms |
| `--ui-duration-slow` | 220ms |
| `--ui-duration-slower` | 320ms |
| `--ui-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` |
| `--ui-ease-enter` | `cubic-bezier(0, 0, 0.2, 1)` |
| `--ui-ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` |

Color and background transitions use `--ui-duration-fast`. A panel entering uses `--ui-duration-base` and `--ui-ease-enter`. A panel leaving uses `--ui-duration-fast` and `--ui-ease-exit`.

Under `prefers-reduced-motion: reduce`, the duration tokens are 0ms. Do not run a decorative animation that ignores them. A spinner **must** have a text alternative ("Loading…") and **must** stop spinning when reduced motion is requested; a static indicator replaces it. Essential state changes still happen, instantly.

## Iconography

One outline set, drawn like Lucide: a 24×24 viewBox, `stroke: currentColor`, round caps and joins, no fill.

| Token | Compact | Comfortable |
| --- | --- | --- |
| `--ui-size-icon-sm` | 14px | 20px |
| `--ui-size-icon-md` | 16px | 24px |
| `--ui-size-icon-lg` | 20px | 28px |
| `--ui-size-icon-stroke` | 1.75 | 2 |

Decorative icons are `aria-hidden="true"`. An icon button has a visible text label or an accessible name. Do not mix a second icon style (filled, duotone, or a different stroke) in the same product.
