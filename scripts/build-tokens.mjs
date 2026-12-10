import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { collectTokens, cssName, cssValue, isAlias, loadTokens } from "./tokens-lib.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsonFile = path.join(rootDir, "tokens", "tokens.json");
const cssFile = path.join(rootDir, "tokens", "tokens.css");

const ACCENT_PRESETS = ["teal", "forest", "copper"];
const ACCENT_ROLES = [
  ["accent", "solid"],
  ["accent-hover", "hover"],
  ["accent-active", "active"],
  ["accent-contrast", "contrast"],
  ["accent-subtle", "subtle"],
  ["accent-fg", "fg"],
  ["accent-border", "border"],
];

function declaration(tokenPath, value, type) {
  return `  ${cssName(tokenPath)}: ${cssValue(value, type)};`;
}

function block(selector, lines) {
  if (!lines.length) return "";
  return `${selector} {\n${lines.join("\n")}\n}\n`;
}

export function renderCss(root) {
  const tokens = collectTokens(root);
  const primitives = [];
  const constants = [];
  const dark = [];
  const light = [];
  const compact = [];
  const comfortable = [];
  const aliases = [];
  const accentAliases = [];

  for (const { path: tokenPath, token } of tokens) {
    if (!tokenPath.startsWith("semantic.")) {
      primitives.push(declaration(tokenPath, token.$value, token.$type));
      continue;
    }
    const themed = token.$extensions?.mode?.light !== undefined;
    const density = token.$extensions?.density?.comfortable !== undefined;
    // An alias declared only on :root inherits its computed color. Nested
    // data-theme and data-accent scopes must declare it again so var() resolves there.
    if (!themed && !density && isAlias(token.$value)) {
      const line = declaration(tokenPath, token.$value, token.$type);
      aliases.push(line);
      if (String(token.$value).includes("accent")) accentAliases.push(line);
      continue;
    }
    if (!themed && !density) {
      constants.push(declaration(tokenPath, token.$value, token.$type));
    }
    if (themed) {
      dark.push(declaration(tokenPath, token.$value, token.$type));
      light.push(declaration(tokenPath, token.$extensions.mode.light, token.$type));
    }
    if (density) {
      compact.push(declaration(tokenPath, token.$value, token.$type));
      comfortable.push(
        declaration(tokenPath, token.$extensions.density.comfortable, token.$type),
      );
    }
  }

  dark.push(...aliases);
  light.push(...aliases);

  const accentDark = (preset) => [
    ...ACCENT_ROLES.map(([semantic, role]) => {
      return `  --ui-color-${semantic}: var(--ui-color-accent-${preset}-${role}-dark);`;
    }),
    ...accentAliases,
  ];
  const accentLight = (preset) => [
    ...ACCENT_ROLES.map(([semantic, role]) => {
      return `  --ui-color-${semantic}: var(--ui-color-accent-${preset}-${role}-light);`;
    }),
    ...accentAliases,
  ];

  function indent(css, spaces) {
    const pad = " ".repeat(spaces);
    return css
      .split("\n")
      .map((line) => (line ? pad + line : line))
      .join("\n");
  }

  // @scope stops at the next opposite theme, so the nearest data-theme wins
  // in every order. An unscoped rule is the dark default (no theme ancestor).
  // :scope covers data-accent on the same element as data-theme.
  function accentScope(rootSelector, limitSelector, values) {
    const rules = ACCENT_PRESETS.map((preset) =>
      block(
        `:scope[data-accent="${preset}"],\n[data-accent="${preset}"]`,
        values(preset),
      ),
    ).join("\n");
    return `@scope (${rootSelector}) to (${limitSelector}) {\n${indent(rules, 2)}}`;
  }

  const sections = [
    `/* ui-spec tokens 1.0.0
 * Generated from tokens/tokens.json by scripts/build-tokens.mjs.
 * Do not edit by hand.
 *
 * Dark theme and compact density are the defaults on :root.
 * Set data-theme="light" or data-theme="dark" on an element to switch.
 * Set data-theme="system" on <html> to follow prefers-color-scheme.
 * Any other value, or no attribute, stays dark.
 * Set data-density="compact" or data-density="comfortable" to switch density.
 * Set data-accent="teal|forest|copper" on any element to recolor that subtree.
 * The nearest data-theme ancestor picks the accent values (@scope stops at
 * the next opposite theme, including when both attributes share an element).
 * Alias tokens (link, selected, disabled, placeholder, chart, viz-seq) are
 * repeated on theme and accent selectors so a nested scope does not inherit
 * the ancestor's already-computed color.
 * The focus ring is not part of the accent group.
 */`,
    block(":root", ["  color-scheme: dark;", ...primitives, ...constants, ...dark, ...compact]),
    block('[data-theme="dark"]', ["  color-scheme: dark;", ...dark]),
    block('[data-theme="light"]', ["  color-scheme: light;", ...light]),
    block('[data-density="compact"]', compact),
    block('[data-density="comfortable"]', comfortable),
    ...ACCENT_PRESETS.map((preset) => block(`[data-accent="${preset}"]`, accentDark(preset))),
    accentScope('[data-theme="dark"]', '[data-theme="light"]', accentDark),
    accentScope('[data-theme="light"]', '[data-theme="dark"]', accentLight),
    `@media (prefers-color-scheme: light) {\n${indent(
      block(":root[data-theme=\"system\"]", ["  color-scheme: light;", ...light]) +
        "\n" +
        accentScope(':root[data-theme="system"]', '[data-theme="dark"]', accentLight),
      2,
    )}\n}`,
    `@media (prefers-reduced-motion: reduce) {
  :root {
    --ui-duration-fast: 0ms;
    --ui-duration-base: 0ms;
    --ui-duration-slow: 0ms;
    --ui-duration-slower: 0ms;
  }
}`,
  ];

  return `${sections.filter(Boolean).join("\n\n")}\n`;
}

function normalize(css) {
  return css.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

function blockBody(css, marker) {
  const at = css.indexOf(marker);
  if (at < 0) return "";
  const start = css.indexOf("{", at);
  const end = css.indexOf("\n}", start);
  if (start < 0 || end < 0) return "";
  return css.slice(start + 1, end);
}

function scopeBlock(css, header) {
  const marker = `@scope ${header}`;
  const at = css.indexOf(marker);
  if (at < 0) return "";
  const open = css.indexOf("{", at);
  if (open < 0) return "";
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth += 1;
    else if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  return "";
}

function assertNestedAliases(css) {
  const themeAliases = [
    "--ui-color-text-disabled: var(--ui-color-text-tertiary);",
    "--ui-color-text-placeholder: var(--ui-color-text-tertiary);",
    "--ui-color-link: var(--ui-color-accent-fg);",
    "--ui-color-selected: var(--ui-color-accent-subtle);",
    "--ui-color-chart-grid: var(--ui-color-border-subtle);",
    "--ui-color-chart-axis: var(--ui-color-border-default);",
    "--ui-color-chart-label: var(--ui-color-text-secondary);",
    "--ui-color-chart-tick: var(--ui-color-text-tertiary);",
    "--ui-color-viz-seq-0: var(--ui-color-viz-sequential-0);",
    "--ui-color-viz-seq-8: var(--ui-color-viz-sequential-8);",
  ];
  const accentAliases = [
    "--ui-color-link: var(--ui-color-accent-fg);",
    "--ui-color-selected: var(--ui-color-accent-subtle);",
  ];
  const themeScopes = ['[data-theme="dark"] {', '[data-theme="light"] {', ':root[data-theme="system"] {'];
  const nearestScopes = [
    {
      header: '([data-theme="dark"]) to ([data-theme="light"])',
      solid: "--ui-color-accent: var(--ui-color-accent-copper-solid-dark);",
    },
    {
      header: '([data-theme="light"]) to ([data-theme="dark"])',
      solid: "--ui-color-accent: var(--ui-color-accent-copper-solid-light);",
    },
    {
      header: '(:root[data-theme="system"]) to ([data-theme="dark"])',
      solid: "--ui-color-accent: var(--ui-color-accent-copper-solid-light);",
    },
  ];
  const missing = [];
  if (/\[data-theme="(?:light|dark)"\]\s*\[data-accent=/.test(css)) {
    missing.push("descendant [data-theme] [data-accent] matches any ancestor theme");
  }
  for (const marker of themeScopes) {
    const body = blockBody(css, marker);
    for (const line of themeAliases) {
      if (!body.includes(line)) missing.push(`${marker} missing ${line}`);
    }
  }
  const unscoped = blockBody(css, '[data-accent="copper"] {');
  for (const line of accentAliases) {
    if (!unscoped.includes(line)) missing.push(`[data-accent="copper"] missing ${line}`);
  }
  if (!unscoped.includes("--ui-color-accent: var(--ui-color-accent-copper-solid-dark);")) {
    missing.push('[data-accent="copper"] must default to the dark preset');
  }
  for (const scope of nearestScopes) {
    const body = scopeBlock(css, scope.header);
    if (!body) {
      missing.push(`missing @scope ${scope.header}`);
      continue;
    }
    if (!body.includes(':scope[data-accent="copper"]')) {
      missing.push(`@scope (${scope.header}) missing same-element copper`);
    }
    if (!body.includes(scope.solid)) missing.push(`@scope (${scope.header}) missing ${scope.solid}`);
    for (const line of accentAliases) {
      if (!body.includes(line)) missing.push(`@scope (${scope.header}) missing ${line}`);
    }
  }
  if (missing.length) {
    console.error(missing.join("\n"));
    console.error("The nearest data-theme must choose accent colors, and nested scopes must redeclare alias tokens.");
    process.exit(1);
  }
}

const check = process.argv.includes("--check");
const root = loadTokens(jsonFile);
const css = normalize(renderCss(root));
assertNestedAliases(css);
if (css.includes("{semantic.") || css.includes("{color.")) {
  console.error("Unresolved alias in tokens.css. Alias paths must match {group.token}.");
  process.exit(1);
}

if (check) {
  const current = fs.existsSync(cssFile) ? normalize(fs.readFileSync(cssFile, "utf8")) : "";
  if (current !== css) {
    console.error("tokens/tokens.css is out of date. Run: node scripts/build-tokens.mjs");
    process.exit(1);
  }
  console.log("tokens/tokens.css matches tokens/tokens.json");
} else {
  fs.mkdirSync(path.dirname(cssFile), { recursive: true });
  fs.writeFileSync(cssFile, css);
  console.log(`Wrote ${path.relative(rootDir, cssFile)} (${css.split("\n").length} lines)`);
}
