#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { blend, contrast, hexChannels, loadTokens, resolve } from "./tokens-lib.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const jsonFile = path.join(rootDir, "tokens", "tokens.json");
const docFile = path.join(rootDir, "docs", "contrast.md");

function mergeTokens(base, extra) {
  if (Array.isArray(extra)) return extra.slice();
  if (!extra || typeof extra !== "object") return extra;
  if (!base || typeof base !== "object" || Array.isArray(base)) return extra;
  const out = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    if (key.startsWith("$") && key !== "$extensions") out[key] = value;
    else out[key] = mergeTokens(base[key], value);
  }
  return out;
}

const shipped = loadTokens(jsonFile);
const tokenFlag = process.argv.indexOf("--tokens");
let root = shipped;
let checkDoc = true;
if (tokenFlag !== -1) {
  const file = process.argv[tokenFlag + 1];
  if (!file || file.startsWith("-")) {
    console.error("Usage: ui-spec-contrast [--tokens path.json] [--write]");
    process.exit(1);
  }
  root = mergeTokens(shipped, loadTokens(path.resolve(file)));
  checkDoc = false;
  console.log(`Checking ${file} merged onto the shipped tokens.`);
}

const SURFACES = [
  "semantic.color.surface.0",
  "semantic.color.surface.1",
  "semantic.color.surface.2",
  "semantic.color.surface.3",
  "semantic.color.surface.inset",
];
const TEXTS = [
  "semantic.color.text.primary",
  "semantic.color.text.secondary",
  "semantic.color.text.tertiary",
  "semantic.color.text.disabled",
  "semantic.color.text.placeholder",
];
const STATUSES = ["success", "warning", "danger", "info", "status-neutral"];
const FILLED = ["success", "warning", "danger", "info"];
const PRESETS = ["teal", "forest", "copper"];

const rows = [];
const failures = [];

function short(tokenPath) {
  return tokenPath
    .replace(/^semantic\.color\./, "")
    .replace(/^color\./, "");
}

function add(kind, theme, name, fg, bg, min) {
  const ratio = contrast(fg, bg);
  const pass = ratio + 1e-9 >= min;
  const row = {
    kind,
    theme,
    name,
    fg,
    bg,
    min,
    ratio,
    pass,
  };
  rows.push(row);
  if (!pass) failures.push(row);
  return row;
}

function color(tokenPath, theme) {
  return resolve(root, tokenPath, theme);
}

for (const theme of ["dark", "light"]) {
  for (const text of TEXTS) {
    for (const surface of SURFACES) {
      add("text", theme, `${short(text)} on ${short(surface)}`, color(text, theme), color(surface, theme), 4.5);
    }
  }

  add(
    "text",
    theme,
    "text.on-tooltip on surface.tooltip",
    color("semantic.color.text.on-tooltip", theme),
    color("semantic.color.surface.tooltip", theme),
    4.5,
  );
  add(
    "text",
    theme,
    "text.primary on accent-subtle",
    color("semantic.color.text.primary", theme),
    color("semantic.color.accent-subtle", theme),
    4.5,
  );
  add(
    "text",
    theme,
    "text.secondary on accent-subtle",
    color("semantic.color.text.secondary", theme),
    color("semantic.color.accent-subtle", theme),
    4.5,
  );
  add(
    "text",
    theme,
    "accent-fg on surface.0",
    color("semantic.color.accent-fg", theme),
    color("semantic.color.surface.0", theme),
    4.5,
  );
  add(
    "text",
    theme,
    "accent-fg on surface.1",
    color("semantic.color.accent-fg", theme),
    color("semantic.color.surface.1", theme),
    4.5,
  );
  add(
    "text",
    theme,
    "accent-fg on surface.2",
    color("semantic.color.accent-fg", theme),
    color("semantic.color.surface.2", theme),
    4.5,
  );
  add(
    "text",
    theme,
    "accent-fg on surface.3",
    color("semantic.color.accent-fg", theme),
    color("semantic.color.surface.3", theme),
    4.5,
  );
  add(
    "text",
    theme,
    "accent-contrast on accent",
    color("semantic.color.accent-contrast", theme),
    color("semantic.color.accent", theme),
    4.5,
  );
  add(
    "text",
    theme,
    "accent-contrast on accent-hover",
    color("semantic.color.accent-contrast", theme),
    color("semantic.color.accent-hover", theme),
    4.5,
  );
  add(
    "text",
    theme,
    "accent-contrast on accent-active",
    color("semantic.color.accent-contrast", theme),
    color("semantic.color.accent-active", theme),
    4.5,
  );

  for (const status of STATUSES) {
    add(
      "text",
      theme,
      `${status}-fg on ${status}-subtle`,
      color(`semantic.color.${status}-fg`, theme),
      color(`semantic.color.${status}-subtle`, theme),
      4.5,
    );
    for (const surface of ["surface.0", "surface.1", "surface.2", "surface.3"]) {
      add(
        "text",
        theme,
        `${status}-fg on ${surface}`,
        color(`semantic.color.${status}-fg`, theme),
        color(`semantic.color.${surface}`, theme),
        4.5,
      );
    }
    add(
      "text",
      theme,
      `${status}-contrast on ${status}`,
      color(`semantic.color.${status}-contrast`, theme),
      color(`semantic.color.${status}`, theme),
      4.5,
    );
    add(
      "text",
      theme,
      "text.primary on " + status + "-subtle",
      color("semantic.color.text.primary", theme),
      color(`semantic.color.${status}-subtle`, theme),
      4.5,
    );
  }

  for (const status of FILLED) {
    add(
      "text",
      theme,
      `${status}-contrast on ${status}-hover`,
      color(`semantic.color.${status}-contrast`, theme),
      color(`semantic.color.${status}-hover`, theme),
      4.5,
    );
    add(
      "text",
      theme,
      `${status}-contrast on ${status}-active`,
      color(`semantic.color.${status}-contrast`, theme),
      color(`semantic.color.${status}-active`, theme),
      4.5,
    );
  }

  for (const preset of PRESETS) {
    for (const role of ["solid", "hover", "active"]) {
      add(
        "text",
        theme,
        `accent.${preset} contrast on ${role}`,
        color(`color.accent.${preset}.contrast.${theme}`, theme),
        color(`color.accent.${preset}.${role}.${theme}`, theme),
        4.5,
      );
    }
    for (const surface of ["surface.0", "surface.1", "surface.2", "surface.3"]) {
      add(
        "text",
        theme,
        `accent.${preset}.fg on ${surface}`,
        color(`color.accent.${preset}.fg.${theme}`, theme),
        color(`semantic.color.${surface}`, theme),
        4.5,
      );
    }
    add(
      "text",
      theme,
      `text.primary on accent.${preset}.subtle`,
      color("semantic.color.text.primary", theme),
      color(`color.accent.${preset}.subtle.${theme}`, theme),
      4.5,
    );
  }

  const hover = color("semantic.color.state.hover", theme);
  const active = color("semantic.color.state.active", theme);
  for (const surface of SURFACES) {
    const base = color(surface, theme);
    for (const text of ["semantic.color.text.primary", "semantic.color.text.secondary", "semantic.color.text.tertiary"]) {
      add("text", theme, `${short(text)} on ${short(surface)} + hover`, color(text, theme), blend(hover, base), 4.5);
      add("text", theme, `${short(text)} on ${short(surface)} + active`, color(text, theme), blend(active, base), 4.5);
    }
  }

  for (const surface of ["semantic.color.surface.0", "semantic.color.surface.1", "semantic.color.surface.2", "semantic.color.surface.inset"]) {
    add("boundary", theme, `border.default on ${short(surface)}`, color("semantic.color.border.default", theme), color(surface, theme), 3);
  }
  for (const surface of ["semantic.color.surface.0", "semantic.color.surface.1", "semantic.color.surface.2", "semantic.color.surface.3"]) {
    add("boundary", theme, `border.strong on ${short(surface)}`, color("semantic.color.border.strong", theme), color(surface, theme), 3);
    add("boundary", theme, `focus-ring on ${short(surface)}`, color("semantic.color.focus-ring", theme), color(surface, theme), 3);
  }
  add(
    "boundary",
    theme,
    "accent on surface.1",
    color("semantic.color.accent", theme),
    color("semantic.color.surface.1", theme),
    3,
  );
  add(
    "boundary",
    theme,
    "accent on surface.0",
    color("semantic.color.accent", theme),
    color("semantic.color.surface.0", theme),
    3,
  );
  for (const status of FILLED) {
    add(
      "boundary",
      theme,
      `${status} on surface.1`,
      color(`semantic.color.${status}`, theme),
      color("semantic.color.surface.1", theme),
      3,
    );
    add(
      "boundary",
      theme,
      `${status}-border on surface.1`,
      color(`semantic.color.${status}-border`, theme),
      color("semantic.color.surface.1", theme),
      3,
    );
  }
add(
      "boundary",
      theme,
      "status-neutral-border on surface.1",
      color("semantic.color.status-neutral-border", theme),
      color("semantic.color.surface.1", theme),
      3,
    );
  for (let i = 1; i <= 10; i += 1) {
    add(
      "graphic",
      theme,
      `viz-${i} on surface.1`,
      color(`semantic.color.viz-${i}`, theme),
      color("semantic.color.surface.1", theme),
      3,
    );
  }
  for (let i = 1; i <= 6; i += 1) {
    add(
      "text",
      theme,
      `shade-ink-${i} on shade-${i}`,
      color(`semantic.color.shade-ink-${i}`, theme),
      color(`semantic.color.shade-${i}`, theme),
      4.5,
    );
  }
  for (const preset of PRESETS) {
    add(
      "boundary",
      theme,
      `accent.${preset}.solid on surface.1`,
      color(`color.accent.${preset}.solid.${theme}`, theme),
      color("semantic.color.surface.1", theme),
      3,
    );
  }
}

const seqDark = color("semantic.color.viz-seq-0", "dark");
const seqLight = color("semantic.color.viz-seq-8", "light");
add("graphic", "dark", "viz-seq-0 on surface.1", seqDark, color("semantic.color.surface.1", "dark"), 3);
add("graphic", "light", "viz-seq-8 on surface.1", seqLight, color("semantic.color.surface.1", "light"), 3);

const seqRows = [];
for (let i = 0; i <= 8; i += 1) {
  const step = color(`semantic.color.viz-seq-${i}`, "dark");
  seqRows.push({
    step: i,
    hex: step,
    dark: contrast(step, color("semantic.color.surface.1", "dark")),
    light: contrast(step, color("semantic.color.surface.1", "light")),
  });
}

function fmt(n) {
  return n.toFixed(2);
}

function table(list) {
  const lines = ["| Pair | Foreground | Background | Ratio | Required |", "| --- | --- | --- | ---: | ---: |"];
  for (const row of list) {
    lines.push(
      `| ${row.name} | \`${row.fg}\` | \`${row.bg}\` | ${fmt(row.ratio)} | ${row.min.toFixed(1)} |`,
    );
  }
  return lines.join("\n");
}

const kinds = [
  ["text", "Text (4.5:1)"],
  ["boundary", "UI boundaries (3:1)"],
  ["graphic", "Graphical marks (3:1)"],
];

let md = `# Contrast ratios

Normative WCAG 2.2 AA results for every text, boundary, and graphical token pair this system ships. Generated by \`scripts/contrast.mjs\`. Do not edit by hand.

Text pairs must clear **4.5:1**. Large text (24px and up, or bold text at 18.67px and up) uses these same text colors, so it clears the **3:1** large-text floor wherever a text pair passes. UI component boundaries and graphical marks must clear **3:1** against the adjacent surface.

\`border.subtle\` is a divider, not a control boundary, and is not in this table. Neutral status chips take their boundary from \`status-neutral-border\`. Hover and active rows are the state overlay composited on the surface.

Sequential steps are one ramp. Step 0 must clear 3:1 on the dark chart surface. Step 8 must clear 3:1 on the light chart surface. Intermediate steps are listed so a chart can pick a visible band; they are not all required to clear 3:1 on both surfaces.

`;

for (const theme of ["dark", "light"]) {
  md += `## ${theme[0].toUpperCase()}${theme.slice(1)} theme\n\n`;
  for (const [kind, title] of kinds) {
    const list = rows.filter((row) => row.theme === theme && row.kind === kind);
    md += `### ${title}\n\n${table(list)}\n\n`;
  }
}

md += `## Sequential ramp

| Step | Hex | On dark surface 1 | On light surface 1 |
| --- | --- | ---: | ---: |
`;
for (const row of seqRows) {
  md += `| ${row.step} | \`${row.hex}\` | ${fmt(row.dark)} | ${fmt(row.light)} |\n`;
}
md += "\n";

const passed = rows.filter((row) => row.pass).length;
md += `Checked ${rows.length} pairs. ${passed} passed. ${failures.length} failed.\n`;

if (process.argv.includes("--write") && checkDoc) {
  fs.mkdirSync(path.dirname(docFile), { recursive: true });
  fs.writeFileSync(docFile, md);
  console.log(`Wrote ${path.relative(rootDir, docFile)}`);
} else if (checkDoc && fs.existsSync(docFile) && fs.readFileSync(docFile, "utf8") !== md) {
  console.error("docs/contrast.md is stale. Run: node scripts/contrast.mjs --write");
  failures.push({ name: "docs/contrast.md stale" });
}

const byTheme = { dark: 0, light: 0 };
for (const row of rows) if (row.pass) byTheme[row.theme] += 1;
console.log(`Pairs ${rows.length}. Dark pass ${rows.filter((r) => r.theme === "dark" && r.pass).length}/${rows.filter((r) => r.theme === "dark").length}. Light pass ${rows.filter((r) => r.theme === "light" && r.pass).length}/${rows.filter((r) => r.theme === "light").length}.`);

if (failures.length) {
  for (const row of failures) {
    if (row.ratio) console.error(`FAIL ${fmt(row.ratio)} < ${row.min}  ${row.theme}  ${row.name}  ${row.fg} on ${row.bg}`);
    else console.error(`FAIL ${row.name}`);
  }
  process.exit(1);
}

console.log("All contrast pairs meet WCAG 2.2 AA.");
void hexChannels;
