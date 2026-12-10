# Buttons and controls

## Buttons

| Variant | Fill | Text | Border |
| --- | --- | --- | --- |
| Primary | `--ui-color-accent` | `--ui-color-accent-contrast` | none |
| Secondary | transparent | `--ui-color-text-primary` | `--ui-color-border-default` |
| Ghost | transparent | `--ui-color-text-primary` | none |
| Danger | `--ui-color-danger` | `--ui-color-danger-contrast` | none |

Hover and active use the matching `-hover` and `-active` fill for primary and danger. Secondary and ghost use `--ui-color-state-hover` and `--ui-color-state-active`.

| Size | Compact height | Comfortable height | Token |
| --- | --- | --- | --- |
| sm | 28px | 44px | `--ui-size-control-sm` |
| md | 32px | 44px | `--ui-size-control-md` |
| lg | 36px | 48px | `--ui-size-control-lg` |

Default is md. Horizontal padding is `--ui-space-3` (md) or `--ui-space-2` (sm). Radius is `--ui-radius-control`. Label weight is medium. Gap to an icon is `--ui-space-2`.

### States

| State | Rule |
| --- | --- |
| Hover | Fill change above. No layout shift. |
| Active | Pressed fill. |
| Focus | `:focus-visible` only. See [Keyboard](keyboard.md). A mouse click does not draw the ring. |
| Disabled | Not in the tab order. Surface-2 fill, disabled text, subtle border. No `opacity`. |
| Loading | `aria-busy="true"`. The label stays (or becomes "Saving…"). A spinner sits in the icon slot. The button does not change width. The button is not pressed again until the action finishes. |

One primary button per region. A danger button is the primary of a destructive confirm, not a second primary next to Save.

## Icon buttons

An icon button uses the sm or md square size (`width` equals the control height). It **must** have an accessible name. The tooltip **may** repeat that name. It is ghost unless it is the primary action.

## Toggles

A switch is for an immediate on/off that saves on change. The label is outside the switch, not only inside it. The on state uses the accent fill and is also drawn as a position change, not color alone.

## Checkbox and radio

The glyph box is `--ui-size-checkbox` (16px compact, 22px comfortable). The hit target is the whole labeled row, at least `--ui-size-target-min`.

The unchecked border is `--ui-color-border-default` (3:1 against the surface). Checked uses the accent fill and an `--ui-color-accent-contrast` mark. A radio group is a `fieldset`.

## Select

A closed select looks like a text field with a chevron icon. The menu is a listbox at `--ui-z-dropdown`, portaled to `body` unless it is inside a dialog. A menu item is at least the control height. Typeahead of the label is available when the list is open.

## Combobox

A combobox is an input plus a listbox. The input remains the focus. Arrow keys move the active option. Enter commits it. Escape closes the list and leaves the text. The listbox does not trap focus away from the input.

## Date and time

Use the platform control, styled with the field tokens, including `--ui-font-size-input`. The value the user sees follows [Data formatting](formatting.md). The stored value is unambiguous (a date-only `YYYY-MM-DD`, or a time with its zone). Do not display the stored wire format as the only label.

## Segmented control

A segmented control is a single-choice group (`role="radiogroup"` or a tab pattern when it switches panels). One segment is selected. The selected segment uses accent-subtle and accent-fg, plus `aria-checked` or `aria-selected`. It is not a row of unrelated buttons.

## Chips and badges

| Kind | Shape | Content |
| --- | --- | --- |
| Status chip | Full radius, subtle fill, fg text, border, icon + label | A workflow status |
| Filter chip | Full radius, default border, removable | An active filter |
| Count badge | Full radius, danger solid, contrast text | A number of unseen items |

A status chip **must** include its icon and its label. A count badge **must** have an accessible name ("3 unread"), not the number alone if the number is the only content in a control.

Chips that are buttons meet `--ui-size-target-min`. A decorative status chip inside a row that is itself the target **may** be shorter, and the row meets the target size.
