# Tables and lists

## Density

Row height is `--ui-size-row`: 28px compact, 48px comfortable. Header cells use the same height. Text is `--ui-font-size-sm` in the body and `--ui-font-size-xs` in the header. Numbers use tabular figures and align to the end of the cell. Text aligns to the start.

A dense track or timeline row is the exception. It uses `--ui-size-track-row` (24px) and **may** be resized taller, down to that token and no further. The exception applies only when the row is not the primary tap target on touch and keyboard navigation is provided. A table row and a list row stay on `--ui-size-row`. See [Theming](theming.md#density).

## Sticky header

The header sticks to the top of the scrolling region at `--ui-z-sticky`. Its background is opaque (surface-2). `aria-sort` is `ascending`, `descending`, or `none`.

## Sorting

A sortable header is a button. Activate it to sort. Activate it again to reverse. A third state is not required. Sort one column at a time unless the view documents a multi-sort.

## Columns

The user **may** resize, hide, and reorder columns.

- Resize uses the [handle rules](layout.md). Min 80px, max 480px. Double-click resets the column.
- Hide and reorder live in a column menu, not only in a drag. Dragging a header **may** reorder, and the menu **must** be able to do it too.
- The user's layout persists per user, per table.

## Selection

- A checkbox column selects rows. The header checkbox selects the visible page, and its accessible name says so ("Select all on this page").
- Shift+click and Shift+arrow extend a range from the anchor row.
- Cmd/Ctrl+click (the `{mod}` key) toggles one row without clearing the others.
- A click without a modifier selects only that row and moves the inspector to it.
- The selected row uses `--ui-color-selected` and keeps primary text at 4.5:1.
- Selection is announced ("3 selected") in the toolbar or the inspector.

## Row actions

Hover **may** reveal a short set of icon buttons (at most three). An overflow menu holds the rest and is always visible, not only on hover, so keyboard and touch users can reach it. The menu is the source of truth. Hover actions are duplicates.

## Inline edit

Enter or F2 on a focused cell edits it. Escape reverts. Enter commits. Editing a cell in the inspector's object follows the inspector save rule if that cell is the inspector field. Editing a cell that is not the inspector uses explicit commit for that cell (Enter) and does not save the whole page.

## Pagination, infinite scroll, virtualization

| Pattern | When |
| --- | --- |
| Pagination | A finite admin list. The user needs a stable position, a total, or a shareable page. Page sizes are 25, 50, and 100. Controls are First, Previous, Next, Last, plus the current page. |
| Infinite scroll | A phone feed or a chronological stream the user only moves down. A **Load more** button **must** exist. Scroll is not the only way to load. |
| Virtualization | The list can exceed about 200 rows in the DOM (a timeline, a large grid). Keyboard, selection, and focus **must** survive row recycling. Do not virtualize a short list. |

## Truncation

Truncate with an ellipsis. If the full value is not visible, a tooltip on hover and focus shows it, or the inspector shows it. The accessible name is the full value. Do not truncate the only copy of a destructive name in a confirm dialog.

## Empty, loading, error

These are three states, not one string reused for all of them.

| State | What the user sees |
| --- | --- |
| Loading | Skeleton rows at `--ui-size-row`, using `--ui-color-skeleton`. The region is `aria-busy="true"` and has a visually hidden "Loading {thing}…". |
| Empty | "No {objects} yet." or "No {objects} match." Plus one next step if the user can act. |
| Error | What failed, in danger text, and a Retry button. |

A table does not show a skeleton and an error at the same time.
