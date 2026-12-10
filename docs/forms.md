# Forms

## Labels

Labels sit above the control. In the compact inspector they sit inline, in a 9rem column. See [Inspector](inspector.md).

Every control has a visible label. Placeholder text is not a label.

## Required and optional

Mark required fields with an asterisk after the label, and include the word "required" in the accessible name (a visually hidden word, or `aria-required="true"` plus the visible asterisk).

Do not write "(required)" or "(optional)" as visible words. Optional fields are unmarked. This is the only rule.

## Widths

| Class of field | Token | Width | Typical value |
| --- | --- | --- | --- |
| xs | `--ui-size-field-xs` | 8rem | Code, count, short time |
| s | `--ui-size-field-s` | 12rem | Date, phone, postal code |
| m | `--ui-size-field-m` | 20rem | Name, email, a single line of text |
| l | `--ui-size-field-l` | 32rem | Address, a long name |
| full | `--ui-size-field-full` | 100% | Textarea, a field in a narrow column |

A field does not default to the full column unless it is `full` or the column is already narrower than its size.

## Help and errors

Help text sits under the control, in `--ui-font-size-xs` and `--ui-color-text-tertiary`. The control's `aria-describedby` points at the help and, when present, the error.

An error replaces the help visually but the help **may** stay in the description. Error text uses `--ui-color-danger-fg`. The control sets `aria-invalid="true"` and its border becomes `--ui-color-danger-border`.

## When to validate

- Validate a field on blur.
- After that field has shown an error, revalidate it on input.
- Do not show an error on the first keystroke before blur.
- On submit, validate every field. If any fail, move focus to the error summary and do not submit.

The error summary is a list at the top of the form, `role="alert"`, each item a link to its field. The summary is the page-level form error. A toast is not.

## Save

One rule:

| Surface | Save |
| --- | --- |
| Dialogs and pages | Explicit Save. Nothing is written on blur or on change. |
| Inspector | Save the field on blur or Enter. Show Saving, Saved, or the error. |

A control that is inherently a commit (a checkbox that means "active", a switch) **may** save on change when it is the whole task. It still shows the saving state if the write can fail. Do not mix blur-save and explicit Save on the same form.

## Dirty state

A page or dialog with explicit Save is dirty when a value differs from the last saved value.

Navigating away, closing the dialog, or changing route while dirty **must** open a confirm: "Discard unsaved changes?" with **Keep editing** (initial focus) and **Discard**. This confirm does not use `window.confirm`.

The browser's `beforeunload` prompt **may** additionally guard closing the tab. It **must not** be the only guard for navigation inside the app.

The inspector's dirty moment is the focused field that has not blurred yet. Leaving the field saves it. A failed save blocks the selection change, as [Inspector](inspector.md) describes.

## Disabled and read-only

| | Disabled | Read-only |
| --- | --- | --- |
| Tab order | No | Yes |
| Submitted with the form | No | Yes |
| Value can be copied | No | Yes |
| Look | Surface-2 fill, disabled text token, subtle border. No opacity. | Normal text. No editing affordance. The border **may** be removed so it reads as text. |

Use read-only when the value is real and the user may copy it. Use disabled when the control does not apply.

## Groups

Related controls sit in a `fieldset` with a `legend`. A radio group or a checkbox group is one fieldset, not a stack of unrelated fields.

## Buttons

The group aligns to the end of the form (the right in LTR).

Order, from start to end: ghost or tertiary, then secondary (**Cancel**), then primary (**Save**, **Add person**). The primary is last in the DOM.

In a danger confirm the order is **Cancel**, then the danger button. The danger button names the object: "Delete shift", not "OK" or "Confirm". Initial focus is Cancel. See [Destructive actions](destructive.md).

Buttons in a group share a height and use `--ui-space-2` between them.
