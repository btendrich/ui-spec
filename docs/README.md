# UI Spec 1.0.0

This directory is the normative specification. Token values live in [`tokens/tokens.json`](../tokens/tokens.json) and [`tokens/tokens.css`](../tokens/tokens.css). The HTML files in [`samples/`](../samples/) illustrate the spec. If a sample and this spec disagree, this spec and the tokens win.

The words **must**, **must not**, **should**, **should not**, and **may** are used as in RFC 2119. An app conforms to 1.0.0 when it sets `data-ui-spec="1.0.0"` and follows every **must**. A **should** may be skipped only with a written reason in that app.

## Contents

1. [Principles](principles.md)
2. [Foundations](foundations.md) — color, type, space, radius, elevation, z-index, motion, icons. Computed contrast ratios are in [Contrast ratios](contrast.md).
3. [Theming](theming.md) — light, dark, density, accent, token names
4. [Layout and app shell](layout.md)
5. [Inspector](inspector.md)
6. [Forms](forms.md)
7. [Buttons and controls](controls.md)
8. [Tables and lists](tables.md)
9. [Overlays](overlays.md)
10. [Destructive actions](destructive.md)
11. [Feedback](feedback.md)
12. [Keyboard and focus](keyboard.md)
13. [Data formatting](formatting.md)
14. [Content and voice](voice.md)
15. [Mobile and touch](mobile.md) — optional, for apps with a phone surface
16. [Accessibility checklist](accessibility.md)
17. [Data visualization](visualization.md)
18. [Adoption checklist](adoption.md)
