# Feedback

## Toasts

A toast confirms a result. It is not a form error and not a dialog.

| | |
| --- | --- |
| Placement | Bottom end (bottom right in LTR), `--ui-space-4` from the edges, above the footer and above the safe-area inset. |
| Width | Up to 24rem |
| Stack | At most 3. A fourth toast dismisses the oldest toast that is not danger. |
| Success and info | 5 seconds, then dismiss. `role="status"`. |
| Warning | 8 seconds. `role="status"`. |
| Danger | Stays until the user dismisses it. `role="alert"`. |
| Undo | The toast includes an Undo button and stays at least 8 seconds. |

Toasts use `--ui-z-toast`. They do not cover the control the user is activating. A new toast does not steal focus.

## Inline errors

Field errors sit under the field. See [Forms](forms.md). They are not toasts.

## Page-level errors

When a view cannot load, the page shows what failed and a **Retry** button. The message is `--ui-color-danger-fg`. A toast is not the only report of a failed page load.

Pattern: "{What happened}. {What to do}."

"The schedule didn't load. Retry."

## Loading

| Place | Indicator |
| --- | --- |
| A region or a table | Skeleton rows at the row height. `aria-busy="true"`. Visually hidden "Loading {thing}…". |
| A button | Spinner plus the label, width stable, `aria-busy="true"`. |
| A full page the user has not seen yet | The same skeleton, not a lone "Loading…" string. The accessible name is still "Loading {thing}…". |

The ellipsis character is `…` (U+2026), not three periods.

Spinners stop under `prefers-reduced-motion`. The text alternative remains.

## Empty states

- One sentence: "No shifts yet." or "No people match."
- A second sentence only when it tells the user what to do next.
- One primary button if they can create the thing.
- No illustration is required. An empty state is not an image with no text.

## Offline and connection

Connection status lives in the footer, as a dot plus a word: "Connected", "Reconnecting", or "Offline". The dot uses success, warning, or danger, and the word is always there.

When the app is offline or a request fails because of the network, a page-level banner stays until the connection returns. The banner has a Retry action when a retry makes sense. A toast **may** announce the transition. The banner is what remains.
