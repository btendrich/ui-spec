# Accessibility checklist

The floor is WCAG 2.2 AA. This is the list an app checks before it claims `data-ui-spec="1.0.0"`. Ratios are computed in [contrast.md](contrast.md).

| Criterion | What this spec requires |
| --- | --- |
| 1.1.1 Non-text content | Decorative icons are `aria-hidden`. Icon buttons have names. Images of meaning have text alternatives. |
| 1.3.1 Info and relationships | Labels are labels. Groups are fieldsets. Tables are tables, or a grid with the right roles. Status is text plus an icon. |
| 1.3.5 Identify input purpose | Name, email, and similar fields set `autocomplete`. |
| 1.4.1 Use of color | Status, selection, and errors are not color alone. |
| 1.4.3 Contrast (minimum) | Text pairs in contrast.md are at least 4.5:1. Large text is at least 3:1, and in practice uses the 4.5:1 tokens. |
| 1.4.4 Resize text | No zoom lock. Layout survives 200% zoom. |
| 1.4.10 Reflow | At 320px CSS width the phone surface is one column. The desktop shell is for 1024px and up. |
| 1.4.11 Non-text contrast | Borders, focus rings, button fills, and chart marks in contrast.md are at least 3:1. |
| 1.4.12 Text spacing | Copy is not clipped when line height, letter spacing, word spacing, or paragraph spacing is increased. |
| 1.4.13 Content on hover or focus | Tooltips are dismissible (Escape), hoverable, and persistent until blur or Escape. |
| 2.1.1 Keyboard | Every action works from the keyboard. |
| 2.1.2 No keyboard trap | Dialogs trap focus on purpose and release it on close. Menus do not trap the rest of the page. |
| 2.4.3 Focus order | Order follows the visual order. Roving tabindex keeps toolbars as one stop. |
| 2.4.6 Headings and labels | Page titles and form labels describe the topic. |
| 2.4.7 Focus visible | The 2px focus ring on `:focus-visible`. |
| 2.4.11 Focus not obscured (2.2) | Sticky bars do not cover the focused control. Containers set `scroll-padding`. |
| 2.5.3 Label in name | The accessible name includes the visible label. |
| 2.5.7 Dragging movements (2.2) | Resize, reorder, and swipe each have a keyboard or button path. |
| 2.5.8 Target size (2.2) | Targets are at least 24×24px. Comfortable density uses 44px. The resize hit area is 24px. |
| 3.2.6 Consistent help (2.2) | If help exists, it is in the same place on each page (the footer or the account menu). |
| 3.3.1 Error identification | Errors name the field and say what is wrong. |
| 3.3.2 Labels or instructions | Required is marked. Help text is present when the format is not obvious. |
| 3.3.3 Error suggestion | The message says what to do. |
| 3.3.7 Redundant entry (2.2) | Do not make the user retype a value already entered in the same flow. |
| 3.3.8 Accessible authentication (2.2) | A login does not depend on a cognitive test. Pasting a password is allowed. |
| 4.1.2 Name, role, value | Dialogs, menus, separators, tabs, and switches expose name, role, and state. |
| 4.1.3 Status messages | Toasts, "Saving…", and "Saved" use `role="status"` or `role="alert"` and do not steal focus, except the form error summary, which does. |

Reduced motion collapses the duration tokens to 0ms and replaces spinners with a static indicator plus text.
