# Adoption checklist

Use this when an existing app starts following 1.0.0. The order is the order to do the work.

1. Pin the package at a tag (`github:btendrich/ui-spec#v1.0.0`) and set `data-ui-spec="1.0.0"` on `<html>`.
2. Import the tokens with `@import "ui-spec/tokens.css";`. A bundler that ignores the exports map may use `@import "ui-spec/tokens/tokens.css";` instead. Delete the app's one-off colors as each screen moves to semantic tokens. Do not keep a second palette "for now" on the same control.
3. Set `data-theme`. Dark is the default. If the app has no light theme yet, ship dark explicitly and add light before calling the theme done. Opt into `data-theme="system"` only with a user setting.
4. Set `data-density`. Desktop defaults to compact. A phone surface defaults to comfortable.
5. Choose one accent. If sections recolor, set `data-accent` on the section and define the whole accent group. Remove any code that points the focus ring at the accent.
6. Replace ad-hoc z-index values with the seven-layer scale. Portal top-level overlays to `body`.
7. Put the inspector on the trailing edge. One implementation. Persist its width. Give it an empty state, a close control, and a collapse control.
8. Pick the save rule per surface. Pages and dialogs get an explicit Save and a dirty guard. The inspector saves on blur and shows Saving / Saved / Error.
9. Mark required fields with an asterisk only. Point `aria-describedby` at help and errors. Add an error summary.
10. Use the button variants, the control sizes, and `:focus-visible`. Give icon buttons names.
11. Make destructive actions follow the confirm-or-undo rule, and name the object.
12. Format dates, times, ranges, money, and names with the canonical patterns. Delete the extra shapes.
13. Write the glossary. One word per concept per audience.
14. If there is a phone surface, apply the optional mobile section: tab bar, 44px targets, safe areas, 16px inputs, no zoom lock, swipe actions with buttons.
15. Run `npx ui-spec-contrast`, or `node node_modules/ui-spec/scripts/contrast.mjs`. Pass `--tokens path.json` to merge an app override onto the shipped tokens and check that result. Fix pairs under 4.5:1 (text) or 3:1 (boundaries) before shipping.
16. Walk the [accessibility checklist](accessibility.md) on the shell, a form, a table, a dialog, and the phone surface if there is one.
