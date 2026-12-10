# Principles

1. **One job per surface.** The main view holds the set. The inspector holds the selected object. A dialog holds a task that must be finished before returning. A toast only confirms something that already happened.
2. **Tokens, not one-off values.** Color, type, space, radius, shadow, motion, and z-index come from the token set. Spacing sits on the 4px grid, except the 44px touch target and the 24px minimum hit target.
3. **Density is a token set.** Compact and comfortable change size tokens. They do not invent a second component library.
4. **Color never carries meaning alone.** A status has a hue and an icon. A control's identity does not depend on color alone.
5. **Focus is not the brand.** The focus ring stays a high-contrast neutral when the accent changes.
6. **Keyboard and pointer are equal.** Every pointer action has a keyboard path. Dragging has a non-drag alternative.
7. **Save is explicit, except in the inspector.** Dialogs and pages use an explicit Save. The inspector saves a field on blur and shows the result.
8. **Name the object.** Confirmations, undo, and empty states name the thing they affect.
9. **The accessibility floor is WCAG 2.2 AA.** Text pairs are at least 4.5:1. Large text and UI boundaries are at least 3:1. Ratios are listed in [contrast.md](contrast.md).
