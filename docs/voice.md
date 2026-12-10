# Content and voice

Plain sentences. Say what happened and what to do. Do not decorate.

## Case

Sentence case for titles, buttons, menus, labels, and empty states. "Save changes", not "Save Changes". Proper nouns keep their case. Glossary terms keep the case recorded below.

## Buttons

A button is a verb, and it names the object when the verb alone is ambiguous.

| Write | Do not write |
| --- | --- |
| Save | OK, Submit |
| Add person | New |
| Delete shift | Confirm, Yes, Delete |
| Cancel | Never mind |
| Retry | Try again? |
| Keep editing | Go back |

Loading text uses the ellipsis character: "Saving…", "Loading people…".

## Errors

"{What happened}. {What to do}."

"That time is in the past. Enter a later time."

Do not blame the user. Do not say only "Invalid" or "Error".

## Empty

"No {objects} yet." when the list is new. "No {objects} match." when a filter removed everything. The next sentence is the action, if there is one.

## Glossary

Each app keeps its own glossary. One word per concept, per audience. The same status **must not** have two names in one audience. A second audience (a phone app, a customer) **may** use a different word if that word is in its own column.

A source qualifier is the word "Automatic" or "Manual", not a parenthetical suffix. Omit it for an audience that does not use the distinction.

```markdown
# Glossary

| Concept | Desk | Phone | Never say |
| --- | --- | --- | --- |
| The place a person works | workspace | workspace | project |
| The person who signs in | member | member | user |
| The thing they are editing | record | record | item, object |
```

The row "say workspace, never project" is the template. Replace the rows with the app's words. Do not leave two words in use for one concept.
