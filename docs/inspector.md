# Inspector

The inspector shows the current selection. It is the place for fields, status, and history of that object. It is not a modal, not a drawer over the page, and not a second app.

## Desktop

At `lg` and up the inspector **must** be a docked column on the trailing edge (right in LTR) for lists, tables, and forms.

- Default width `--ui-size-inspector` (360px), min `--ui-size-inspector-min` (280px), max `--ui-size-inspector-max` (560px), clamped so the main region keeps 320px. See [Layout](layout.md).
- The user **may** resize it. The width **must** persist per user.
- Collapsing it leaves a 40px rail (`--ui-size-inspector-collapsed`) with an expand control and a vertical label. Collapsing is separate from Close.
- Close clears the selection and shows the empty state. It does not unmount the column. The layout **must not** jump when the selection goes from one object to none.
- When nothing is selected, the panel stays at its width and shows an empty state: what this panel is for, and how to select something. No illustration is required.

## Bottom dock

A horizontal timeline or track view, where width is the scarce axis, **may** dock the inspector on the bottom edge instead of the trailing column. Lists, tables, and forms keep the column.

```
┌ top bar ──────────────────────────────────────────────┐
│ tracks                                                │
│ inspector, full width of the track view               │
├ footer ───────────────────────────────────────────────┤
```

- Default height `--ui-size-inspector-dock` (240px), min `--ui-size-inspector-dock-min` (160px), max `--ui-size-inspector-dock-max` (480px). The max is also clamped so the track region keeps `--ui-size-track-min` (240px).
- Resize uses the same handle rules as the column, on the vertical axis. The height **must** persist per user, separately from the column width.
- Collapse leaves the same 40px rail, as a horizontal bar with an expand control and a label. Close still clears the selection and leaves the dock mounted at its height.
- The header, empty state, fields, and save rules are the same as the column. The body scrolls. The header does not.

## Header

| Slot | Content |
| --- | --- |
| Object type | A short eyebrow: "Shift", "Person". Sentence case. |
| Title | The object's name. |
| Close | Clears the selection. Accessible name "Close inspector". |

Actions that belong to the object (a status menu, an overflow) sit in the header, after the title. Do not put Save in the header. The inspector does not have a Save button.

## Body

- Content is stacked sections. A section **may** be a disclosure. The first section is open.
- In compact density, fields are inline: label in a 9rem column, control in the rest. Labels are `--ui-font-size-xs` and `--ui-color-text-secondary`.
- In comfortable density, labels are top-aligned, same as a page form.
- The body scrolls. The header does not.

## Selection

The inspector shows the main view's selection. One object fills the fields. Several objects show:

- Header title "3 shifts selected" (the count and the noun).
- A field whose values differ shows the word "Mixed" and does not pretend they are equal.
- An edit applies to every selected object.
- Status is still a labeled control with an icon, never a bare color.

Changing the selection moves focus out of the current field, which saves it. If that save fails, the selection **must not** change until the user retries or reverts the field.

## Save

The inspector is the only surface that saves on blur. See [Forms](forms.md).

- Blur or Enter commits the field. An unchanged value does not call the server.
- Escape reverts the field if the commit has not finished.
- A persistent status in the inspector header or section reads "Saving…", "Saved", or "Couldn't save." with a retry. "Saved" **may** clear after 2 seconds. The error stays until the next successful save or a revert.
- The status is a live region: `role="status"` for saving and saved, `role="alert"` for the error.

## Mobile

This applies only to apps that have a phone surface. See [Mobile](mobile.md).

| Inspector content | Presentation |
| --- | --- |
| A form, more than one section, or anything the user edits | A full-screen pushed view. A Back control returns to the list. The list is not interactive underneath. |
| A short read-only summary: one status, at most five fields, and at most one action group | A bottom sheet with two detents, about 40% and 90% of the height. |

If a save is in flight or a field is dirty and unsaved, neither the push nor the sheet dismisses until the save finishes or the user discards it through the [dirty guard](forms.md).
