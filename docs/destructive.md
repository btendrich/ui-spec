# Destructive actions

One rule.

**Ask for a confirm** when the action deletes data, irreversibly changes it, affects another person, revokes access, or cannot be undone in one step.

**Offer undo instead of a confirm** when all of these are true:

- The action can be undone in one step.
- The undo is actually offered, either in a toast for at least 8 seconds or on a persistent undo stack (below).
- No other person is notified or affected.

If undo is not really implemented, use a confirm.

An action that notifies or messages another person **always** asks for a confirm, including inside a dense editor that has an undo stack. Sending, asking, or stopping a message is not covered by undo alone.

## Undo stack

A dense editor, such as a track grid or a timeline, **may** use a persistent undo stack instead of a per-action confirm and instead of an 8-second toast.

- The stack is visible. An Undo control stays in the editor and names the action it will reverse ("Undo move"). A count or a short list **may** show more than the last action.
- `{mod}+Z` undoes. `{mod}+Shift+Z` redoes. Both appear in the cheat sheet under Edit. See [Keyboard](keyboard.md).
- The control stays for the session. It does not disappear after 8 seconds.
- Edits the stack can reverse do not each ask for a confirm.
- An action that notifies or messages another person still asks for a confirm.

## Copy

The title and the action button name the object.

- Title: "Delete shift on Tue, Nov 10?"
- Buttons: **Cancel**, then **Delete shift**

Do not use "OK", "Confirm", "Yes", or "Submit" as the destructive label. Do not use `window.confirm` or `window.alert`.

Initial focus is Cancel. The destructive button is the danger variant. Backdrop click does not confirm and does not dismiss.

## Typed confirmation

Ask the user to type the object's name only when they are deleting a container that holds many records (an account, a workspace, a run that already has hours). Ordinary deletes do not require typing.

## What is not a delete

Removing a row that was never saved does not need a confirm. Removing a row that was saved does, unless the undo rule above is met.

Turning something off that can be turned on again in the same place, and that does not destroy data, does not need a confirm. If the off switch notifies another person or revokes their access, it needs a confirm.
