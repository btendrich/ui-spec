# Layout and app shell

The desktop shell is a full-viewport column used at `lg` (1024px) and up. The sidebar is optional.

With a sidebar. This is required when primary navigation has more than 7 top-level sections, and optional when it has fewer:

```
┌ top bar ──────────────────────────────────────────────┐
│ sidebar │ main                         │ inspector    │
├ footer ───────────────────────────────────────────────┤
```

With primary navigation in the top bar, allowed when there are 7 or fewer top-level sections:

```
┌ top bar: mark · primary nav · utilities ──────────────┐
│ main                                   │ inspector    │
├ footer ───────────────────────────────────────────────┤
```

| Region | Token | Size | Notes |
| --- | --- | --- | --- |
| Top bar | `--ui-size-topbar` | 48px | Product mark, primary nav or module switch, search, account. One row. |
| Sidebar | `--ui-size-sidebar` | 240px | Optional. Default 240 when used. Min 200, max 320. Collapsed rail 56px, icons only. |
| Main | `--ui-size-main-min` | ≥ 320px | The only region that scrolls as a page. `min-width: 0` so children can shrink. |
| Inspector | `--ui-size-inspector` | 360px | Trailing column by default. Min 280, max 560. Collapsed rail 40px. See [Inspector](inspector.md). |
| Footer | `--ui-size-footer` | 32px | Status, one line. Connection, context hints (at most 3), quiet links. |

The inspector is part of the shell. It **must not** overlay the main view at `lg` and up. When a sidebar is used, it **must not** overlay the main view at `lg` and up.

Below `lg`, do not use this column shell. An app with a phone surface uses the [mobile shell](mobile.md). A desktop-only app **may** collapse the sidebar to its rail and turn the inspector into the mobile inspector pattern.

## Top-bar navigation

Use this pattern when primary navigation has 7 or fewer top-level sections. An eighth section uses the sidebar.

- The top bar stays one row at `--ui-size-topbar`.
- Order: product mark, primary navigation, then utilities (search, account) at the end.
- Each item is a link with a visible text label. An icon **may** sit beside the label. An icon alone is not a top-level section.
- The current item sets `aria-current="page"`. Its selected treatment uses `--ui-color-selected` or an underline, and the label is always there.
- The nav landmark is labeled (`aria-label="Primary"`). Each item is in the tab order.
- A section switcher that recolors the app sets `data-accent` on the shell. That is the normal accent. The focus ring stays `--ui-color-focus-ring`. See [Theming](theming.md#accent).
- If the labels would overflow at `lg`, use the sidebar. Do not shrink the labels into a hamburger. A hamburger is not desktop primary navigation.

## Bottom inspector

Lists, tables, and forms keep the trailing inspector column. A horizontal timeline or track view, where width is the scarce axis, **may** dock the inspector along the bottom instead. Same header, close, collapse, empty state, and save rules. Sizes are in [Inspector](inspector.md). The track region keeps at least `--ui-size-track-min` (240px).

## Breakpoints

Media queries cannot read custom properties. Repeat these pixel values and keep them in sync with the tokens.

| Token | Min width | Use |
| --- | --- | --- |
| `--ui-breakpoint-sm` | 640px | Large phone, minor layout shifts |
| `--ui-breakpoint-md` | 768px | Stacked toolbars may sit side by side |
| `--ui-breakpoint-lg` | 1024px | Desktop shell starts |
| `--ui-breakpoint-xl` | 1280px | Wider main column |
| `--ui-breakpoint-2xl` | 1536px | Extra page padding only |

The shell does not reflow its regions between `lg` and `2xl`. Regions resize by dragging, not by a breakpoint.

## Resizable regions

These **may** be resized by the user:

| Region | Axis | Default | Min | Max |
| --- | --- | --- | --- | --- |
| Sidebar | horizontal | 240px | 200px | 320px |
| Inspector column | horizontal | 360px | 280px | min(560px, viewport − sidebar − 320px) |
| Inspector dock | vertical | 240px | 160px | min(480px, viewport − top bar − footer − 240px) |
| Split pane | either | set by the view | 160px per pane | the other pane keeps its min |
| Table column | horizontal | content | 80px | 480px |
| Track row | vertical | `--ui-size-track-row` | `--ui-size-track-row` | 96px |

Nothing else is resizable. Modal widths, the top bar, and the footer are fixed.

| Rule | Value |
| --- | --- |
| Visible handle | `--ui-size-handle` (4px) |
| Hit target | `--ui-size-handle-hit` (24px), centered on the handle |
| Pointer | `col-resize` or `row-resize` |
| Keyboard | The handle is `role="separator"` with `aria-orientation`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and a label. Arrow keys move 8px. Shift+arrow moves 32px. Home and End go to min and max. |
| Reset | Double-click the handle, or Enter when it is focused, restores the default. |
| Persistence | Save the size per user when the pointer or key is released. Restore it on the next visit. Collapse state is stored separately from the expanded size, so expanding restores the user's width or height. The column width and the bottom-dock height are stored separately. |

Dragging **must** have this keyboard path (WCAG 2.5.7). The hit target **must** be at least 24×24px (WCAG 2.5.8).

## Scroll and focus

A sticky header or footer **must not** cover a focused control. Scrolling containers set `scroll-padding` to the sticky bars' heights.

## Page padding

Inside the main region, page padding is `--ui-space-4` (16px) in compact density. A wide settings page **may** use `--ui-space-8` (32px) from `md` up. Do not add a second page gutter system.
