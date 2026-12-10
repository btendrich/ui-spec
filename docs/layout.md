# Layout and app shell

The desktop shell is a full-viewport column used at `lg` (1024px) and up.

```
┌ top bar ──────────────────────────────────────────────┐
│ sidebar │ main                         │ inspector    │
├ footer ───────────────────────────────────────────────┤
```

| Region | Token | Size | Notes |
| --- | --- | --- | --- |
| Top bar | `--ui-size-topbar` | 48px | Product mark, primary nav or module switch, search, account. One row. |
| Sidebar | `--ui-size-sidebar` | 240px | Default. Min 200, max 320. Collapsed rail 56px, icons only. |
| Main | `--ui-size-main-min` | ≥ 320px | The only region that scrolls as a page. `min-width: 0` so children can shrink. |
| Inspector | `--ui-size-inspector` | 360px | Default. Min 280, max 560. Collapsed rail 40px. See [Inspector](inspector.md). |
| Footer | `--ui-size-footer` | 32px | Status, one line. Connection, context hints (at most 3), quiet links. |

The inspector is a column of the shell. It **must not** overlay the main view at `lg` and up. The sidebar **must not** overlay the main view at `lg` and up.

Below `lg`, do not use this three-column shell. An app with a phone surface uses the [mobile shell](mobile.md). A desktop-only app **may** collapse the sidebar to its rail and turn the inspector into the mobile inspector pattern.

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
| Inspector | horizontal | 360px | 280px | min(560px, viewport − sidebar − 320px) |
| Split pane | either | set by the view | 160px per pane | the other pane keeps its min |
| Table column | horizontal | content | 80px | 480px |
| Timeline-like row | vertical | `--ui-size-row` | `--ui-size-row` | 96px |

Nothing else is resizable. Modal widths, the top bar, and the footer are fixed.

| Rule | Value |
| --- | --- |
| Visible handle | `--ui-size-handle` (4px) |
| Hit target | `--ui-size-handle-hit` (24px), centered on the handle |
| Pointer | `col-resize` or `row-resize` |
| Keyboard | The handle is `role="separator"` with `aria-orientation`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and a label. Arrow keys move 8px. Shift+arrow moves 32px. Home and End go to min and max. |
| Reset | Double-click the handle, or Enter when it is focused, restores the default. |
| Persistence | Save the size per user when the pointer or key is released. Restore it on the next visit. Collapse state is stored separately from the expanded size, so expanding restores the user's width. |

Dragging **must** have this keyboard path (WCAG 2.5.7). The hit target **must** be at least 24×24px (WCAG 2.5.8).

## Scroll and focus

A sticky header or footer **must not** cover a focused control. Scrolling containers set `scroll-padding` to the sticky bars' heights.

## Page padding

Inside the main region, page padding is `--ui-space-4` (16px) in compact density. A wide settings page **may** use `--ui-space-8` (32px) from `md` up. Do not add a second page gutter system.
