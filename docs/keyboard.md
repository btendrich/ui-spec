# Keyboard and focus

## Focus ring

```css
:focus-visible {
  outline: var(--ui-size-focus-width) solid var(--ui-color-focus-ring);
  outline-offset: var(--ui-size-focus-offset);
}
```

Both sizes are 2px. The ring uses `:focus-visible` on every control, including text fields. A pointer click does not show it.

Do not remove the outline unless a replacement meets the same 2px, the same color, and the same offset. A background change is not a focus ring.

The ring color is `--ui-color-focus-ring`. It is not the accent. Section accents do not recolor it.

Sticky bars **must not** hide the ring. See [Layout](layout.md).

## Shortcut conventions

`{mod}` is Cmd on macOS and Ctrl elsewhere.

- Do not use Alt as the only modifier. It belongs to the platform and to character input.
- A single-key shortcut **must not** fire while focus is in an input, textarea, select, or contenteditable, or while a dialog, alert dialog, or menu is open.
- `{mod}` shortcuts **may** fire in a text field when they are the standard edit keys (C, V, X, Z, A) or a command palette (`{mod}+K`).
- `{mod}+Z` undoes and `{mod}+Shift+Z` redoes when the view has an [undo stack](destructive.md#undo-stack). Both belong in the Edit group of the cheat sheet.
- `?` opens the shortcut cheat sheet for the current view. The sheet is a dialog. It groups shortcuts by Navigate, Edit, and View.
- The footer **may** show at most three context hints for the current focus. Hints are short: "Enter edit".

Arrow navigation inside a grid or a timeline:

| Keys | Action |
| --- | --- |
| Arrow keys | Move to the adjacent cell or row |
| Shift+arrow | Extend the selection |
| Home / End | First and last cell in the row, or first and last row if the view is one-dimensional |
| `{mod}`+arrow | Jump to the next filled cell, when the view has gaps |

The view **must** keep a visible focus and a selected state that are not the same thing when both exist. Focus is the ring. Selection is the accent-subtle fill.

## Roving tabindex

Toolbars, tab lists, menu bars, radio groups, and menus use roving tabindex.

- One item has `tabindex="0"`. The rest have `tabindex="-1"`.
- Tab moves into the group and then out of it.
- Arrow keys move the roving item and, for tabs and radios, select it.
- Home and End move to the ends.

Do not put every toolbar button in the tab order.
