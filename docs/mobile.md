# Mobile and touch

**This section is optional.** It applies only to an app that has a phone surface. A desktop-only app ignores it.

The phone surface uses comfortable density: 16px body, 44px minimum targets, 48px rows. A 24px track row is a desktop exception for a grid that is not the tap target. A phone list row stays on `--ui-size-row`.

## Navigation

Use a tab bar, not a hamburger, as the primary navigation. At most 5 items. Each item is an icon and a label. The selected item uses accent-fg and `aria-current="page"`.

A hamburger **may** hold secondary links (account, settings) behind one of the tabs or behind an overflow. It **must not** be the only way to reach the primary sections.

## Targets and type

- Interactive targets are at least 44×44px, including the tab bar, list rows, and icon buttons.
- Input text is at least 16px (`--ui-font-size-input` in comfortable density). This is what stops iOS from zooming on focus.
- Do not set `maximum-scale=1` or `user-scalable=no`. The user **must** be able to pinch-zoom.

## Safe areas

The viewport is `width=device-width, initial-scale=1, viewport-fit=cover`.

The shell pads `env(safe-area-inset-top)`, `right`, `bottom`, and `left`. The tab bar's padding includes the bottom inset so its items sit above the home indicator. The top bar's padding includes the top inset. A toast's bottom offset includes the inset plus the tab bar.

`theme-color` and the manifest `theme_color` / `background_color` match `--ui-color-surface-0` and update when the theme changes. On iOS, `apple-mobile-web-app-status-bar-style` is `black-translucent` in the dark theme so the page can paint the status-bar inset. The web view is responsible for that inset when the native shell uses `contentInset: never`.

## Bottom sheets

A bottom sheet is for a short read-only summary or a single action group. See [Inspector](inspector.md) for when the inspector becomes a sheet instead of a pushed view.

- Detents at about 40% and 90% of the height.
- Top radius `--ui-radius-2xl`.
- A visible grab handle, and a Close button. Dragging is not the only dismiss.
- Scrim click does not dismiss when the sheet can be dirty.
- `role="dialog"`, `aria-modal="true"`, focus moved inside, focus returned on close.

## Swipe

A swipe action **must** have a visible button that does the same thing. The button is on the row, in the detail view, or in an overflow that is always reachable.

Swipe is a shortcut. It is not the only path. A destructive swipe still follows [Destructive actions](destructive.md).

## Pull to refresh

| | |
| --- | --- |
| Threshold | 64px |
| Visual cap | 96px |
| Refreshing row | 36px |

A **Refresh** button **must** exist as well. Under `prefers-reduced-motion`, the pull does not animate a travel distance; the refreshing state is a static indicator plus "Refreshing…".

## Haptics

Haptics are optional. A short impact **may** mark a successful swipe commit or a destructive confirm. Do not haptic on ordinary taps. Do not haptic when `prefers-reduced-motion` is set. The action **must** be clear without the haptic.

## Orientation

Support portrait and landscape. Do not lock orientation in the manifest unless a view is genuinely unusable in one of them. The tab bar remains reachable in both.

## Installed app

A minimal manifest:

```json
{
  "display": "standalone",
  "start_url": "/",
  "background_color": "#131310",
  "theme_color": "#131310"
}
```

`background_color` and `theme_color` are the dark `--ui-color-surface-0` unless the app's default theme is light. Do not set `orientation`. Icons include a 192px and a 512px purpose `any`, and a maskable icon if the platform crops one.

An "Add to Home Screen" prompt **may** be dismissed. Remember the dismissal for at least 30 days. Do not show it inside an already installed app.
