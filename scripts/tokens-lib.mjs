import fs from "node:fs";

/**
 * Shared reader for tokens/tokens.json.
 * Semantic color `$value` is the dark theme. Light lives at `$extensions.mode.light`.
 * Size `$value` is compact density. Comfortable lives at `$extensions.density.comfortable`.
 * An alias `{group.token}` becomes a CSS var() so theme and density keep cascading.
 */

export function loadTokens(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function collectTokens(root) {
  const tokens = [];
  function walk(node, prefix) {
    if (!node || typeof node !== "object" || Array.isArray(node)) return;
    for (const [key, value] of Object.entries(node)) {
      if (key.startsWith("$")) continue;
      const path = prefix ? `${prefix}.${key}` : key;
      if (value && typeof value === "object" && "$value" in value) {
        tokens.push({ path, token: value });
      } else {
        walk(value, path);
      }
    }
  }
  walk(root, "");
  return tokens;
}

export function cssName(tokenPath) {
  let path = tokenPath;
  if (path.startsWith("semantic.")) path = path.slice("semantic.".length);
  return `--ui-${path.replaceAll(".", "-")}`;
}

export function isAlias(value) {
  return typeof value === "string" && /^\{[a-zA-Z0-9.-]+\}$/.test(value);
}

export function aliasPath(value) {
  return value.slice(1, -1);
}

export function formatValue(value, type) {
  if (value === "none" || value === "transparent") return value;
  if (type === "fontFamily") {
    const families = Array.isArray(value) ? value : [value];
    return families
      .map((family) => (/[^a-zA-Z0-9-]/.test(family) ? `"${family}"` : family))
      .join(", ");
  }
  if (type === "cubicBezier") {
    if (!Array.isArray(value) || value.length !== 4) {
      throw new Error(`cubicBezier needs 4 numbers, got ${JSON.stringify(value)}`);
    }
    return `cubic-bezier(${value.join(", ")})`;
  }
  if (type === "shadow") {
    if (value === "none") return "none";
    const parts = Array.isArray(value) ? value : [value];
    return parts
      .map((shadow) => {
        if (typeof shadow === "string") return shadow;
        const spread = shadow.spread ?? "0px";
        return `${shadow.offsetX} ${shadow.offsetY} ${shadow.blur} ${spread} ${shadow.color}`;
      })
      .join(", ");
  }
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return value;
  throw new Error(`Cannot format ${type} value ${JSON.stringify(value)}`);
}

export function cssValue(value, type) {
  if (isAlias(value)) return `var(${cssName(aliasPath(value))})`;
  return formatValue(value, type);
}

export function getToken(root, tokenPath) {
  const parts = tokenPath.split(".");
  let node = root;
  for (const part of parts) {
    if (!node || typeof node !== "object" || !(part in node)) {
      throw new Error(`Missing token ${tokenPath}`);
    }
    node = node[part];
  }
  if (!node || typeof node !== "object" || !("$value" in node)) {
    throw new Error(`Not a token: ${tokenPath}`);
  }
  return node;
}

/** Resolve a token to a concrete string for one theme. Aliases follow the theme. */
export function resolve(root, tokenPath, theme, seen = new Set()) {
  if (seen.has(tokenPath)) throw new Error(`Alias cycle at ${tokenPath}`);
  seen.add(tokenPath);
  const token = getToken(root, tokenPath);
  let value = token.$value;
  if (theme === "light" && token.$extensions?.mode?.light !== undefined) {
    value = token.$extensions.mode.light;
  }
  if (isAlias(value)) return resolve(root, aliasPath(value), theme, seen);
  return formatValue(value, token.$type);
}

export function hexChannels(hex) {
  const raw = hex.replace("#", "");
  if (raw.length !== 6 && raw.length !== 8) {
    throw new Error(`Expected hex color, got ${hex}`);
  }
  const r = parseInt(raw.slice(0, 2), 16);
  const g = parseInt(raw.slice(2, 4), 16);
  const b = parseInt(raw.slice(4, 6), 16);
  const a = raw.length === 8 ? parseInt(raw.slice(6, 8), 16) / 255 : 1;
  return { r, g, b, a };
}

export function blend(top, bottom) {
  const t = hexChannels(top);
  const b = hexChannels(bottom);
  if (b.a !== 1) throw new Error(`Bottom color must be opaque, got ${bottom}`);
  const a = t.a;
  const ch = (tc, bc) => Math.round(tc * a + bc * (1 - a));
  return (
    "#" +
    [ch(t.r, b.r), ch(t.g, b.g), ch(t.b, b.b)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

function linearize(channel) {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function luminance(hex) {
  const { r, g, b, a } = hexChannels(hex);
  if (a !== 1) throw new Error(`Contrast needs an opaque color, got ${hex}`);
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

export function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}
