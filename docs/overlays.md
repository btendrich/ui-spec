# Overlays

Use the smallest surface that can do the job.

| Surface | Use it when | Do not use it when |
| --- | --- | --- |
| Inspector | The user is looking at or editing the selection | The task must be finished before they can look at the page |
| Modal | A form or a task that must be finished or cancelled | The content is the selection. That is the inspector. |
| Confirm | A destructive or irreversible action. See [Destructive actions](destructive.md). | The user needs a form. |
| Side sheet | A short transient tool that is not the selection (filters, a create flow that should keep the page in view) | Selection detail. At `lg` and up the inspector is never a sheet over the page. |
| Popover | Anchored, rich, non-modal content (a legend, a preview) | A list of commands. That is a menu. |
| Menu | A list of commands from a button | More than about 12 items, or items that need fields |
| Context menu | The same, opened at the pointer | The only way to reach those commands. They also live in the overflow or the menu bar. |
| Tooltip | The accessible name of an icon button, or the full text of a truncated value | Anything the user must read to succeed. No buttons inside a tooltip. |
| Toast | A confirmation of something that already happened | A form error, a failed save the user must fix in place, or the only report of a destructive result |

## Modal sizes

| Size | Max width | Max height | Use |
| --- | --- | --- | --- |
| sm | 24rem | the dialog cap below | Confirm |
| md | 28rem | the dialog cap below | A short form |
| lg | 32rem | the dialog cap below | A standard form |
| xl | 36rem | the dialog cap below | A wide form |
| workspace | `--ui-size-dialog-workspace` (72rem), and no wider than the viewport minus two `--ui-space-4` | `min(--ui-size-dialog-workspace-height, calc(100dvh - 2 * --ui-space-4))` | A two-pane tool |

The dialog also caps at `calc(100dvh - 2 * --ui-space-4)`. Body content scrolls inside the dialog. The header and the button row stay put. Radius is `--ui-radius-xl`. Shadow is `--ui-shadow-3`. Padding is `--ui-space-4`.

A workspace dialog is for a two-pane tool that configures the current view and then returns to it: a list and its settings, a source pane and a result pane. Prefer a page when the task is a destination of its own, when it needs the shell's primary navigation for a long session, or when it would be the only thing on screen beyond a short configuration. Ordinary confirms stay `sm`. Avoid stacking a second dialog on a workspace dialog; a confirm opened from it is the one case that is normal.

## Behavior

These rules apply to modals, confirms, and side sheets.

- The node portals to `document.body`, at `--ui-z-overlay`.
- A scrim (`--ui-color-scrim`) covers the page. The page behind does not scroll.
- **Backdrop click does not close** the dialog. Close happens from Cancel, Close, or Escape.
- Escape closes the topmost dialog. If a menu inside it is open, Escape closes the menu first.
- Focus moves inside on open. Tab and Shift+Tab cycle inside. The focus ring stays visible.
- On close, focus returns to the control that opened it.
- A menu, listbox, or popover that belongs to a dialog stays inside the dialog. It does not portal to `body`, where `--ui-z-dropdown` would sit under the scrim.

Initial focus:

| Dialog | Focus |
| --- | --- |
| Confirm, including a danger confirm | The Cancel button |
| Form | The first invalid field, otherwise the first field |
| Anything else | The dialog itself (`tabindex="-1"`) so its name is announced |

A confirm is `role="alertdialog"`. Other dialogs are `role="dialog"`. Both set `aria-modal="true"` and are named by the title (`aria-labelledby`).

Enter activates the primary button, except inside a textarea, where Enter inserts a line and Cmd/Ctrl+Enter activates the primary button.

## Menus, popovers, tooltips

- A menu uses roving tabindex. Arrow keys move, Home and End jump, Enter activates, Escape closes. Typeahead by first letter **should** work.
- A popover closes on Escape and on an outside click. It does not trap focus unless it contains a field, in which case it is a dialog.
- A tooltip opens on hover and on focus, after about 400ms, and closes on Escape and on blur. It uses `--ui-z-tooltip`, `--ui-color-surface-tooltip`, and `--ui-color-text-on-tooltip`. It is not the only label.

## Stacking

Only the [z-index scale](foundations.md#z-index) is used. Toasts sit above dialogs so a save error remains visible. Tooltips sit above toasts. Two dialogs are both `--ui-z-overlay`; the one opened later is later in the DOM and paints on top. Avoid stacked dialogs. A confirm opened from a dialog is the one case that is normal.
