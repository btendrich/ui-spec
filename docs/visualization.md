# Data visualization

Chart colors are tokens. A chart does not hard-code a hex.

## Categorical palette

Ten hues, tuned per theme so each mark is at least 3:1 against `--ui-color-surface-1`. Use them in order. Do not place two neighboring hues on top of each other as the only difference between two series; the legend still names each series.

| Token | Dark | Light | Name |
| --- | --- | --- | --- |
| `--ui-color-viz-1` | `#fb9890` | `#ac3031` | rose |
| `--ui-color-viz-2` | `#ff9a64` | `#9c470d` | orange |
| `--ui-color-viz-3` | `#e8ab3e` | `#825b0c` | amber |
| `--ui-color-viz-4` | `#b5c24e` | `#626a09` | lime |
| `--ui-color-viz-5` | `#6ad18a` | `#05773b` | green |
| `--ui-color-viz-6` | `#1bd4b7` | `#097463` | teal |
| `--ui-color-viz-7` | `#1acfdf` | `#157079` | cyan |
| `--ui-color-viz-8` | `#80bdfb` | `#0465af` | blue |
| `--ui-color-viz-9` | `#bda8fc` | `#6c4ab3` | violet |
| `--ui-color-viz-10` | `#ee94db` | `#973787` | pink |

Series are also distinguished by the legend text. A line chart **should** vary dash pattern when more than three series share the plot.

These hues are also the pool for [app-defined statuses](foundations.md#app-defined-statuses). A status and a chart series **may** share a hue when they mean the same thing. They **must not** share a hue when they mean different things in the same view.

## Sequential ramp

`--ui-color-viz-seq-0` (light) through `--ui-color-viz-seq-8` (dark). Higher values are darker in both themes.

| Step | Hex | Against dark surface 1 | Against light surface 1 |
| --- | --- | --- | --- |
| 0 | `#e9f5f3` | 15.28 | 1.03 |
| 1 | `#cce4e1` | 12.79 | 1.23 |
| 2 | `#a8cdc9` | 9.94 | 1.59 |
| 3 | `#87b5b1` | 7.53 | 2.10 |
| 4 | `#649792` | 5.18 | 3.04 |
| 5 | `#477975` | 3.46 | 4.56 |
| 6 | `#35615d` | 2.45 | 6.44 |
| 7 | `#284946` | 1.73 | 9.12 |
| 8 | `#1b3331` | 1.27 | 12.42 |

Step 0 clears 3:1 on the dark chart surface. Step 8 clears 3:1 on the light chart surface. Middle steps are the heat. A cell that does not clear 3:1 against the chart background **must** also carry a 1px `--ui-color-chart-grid` stroke, or the encoding **must** include a label.

Text on a sequential cell uses `--ui-color-text-primary` of the theme whose surface the cell clears 4.5:1 against. If neither theme's primary text clears 4.5:1, the cell has no text; the value is in the tooltip or the legend.

## Shaded categories

A shaded category is one family at several degrees: rate steps, grades, tiers. It is not a status and not the sequential ramp above.

1. Pick one hue.
2. Build 4 to 8 steps, lightest to darkest, per theme. Only luminance changes.
3. Each step has an ink, dark or light, that clears 4.5:1 on that step in that theme.
4. A label or a legend names the step. Color is not the only signal.
5. Do not reuse `--ui-color-viz-seq-*`. That ramp encodes magnitude on a chart. A shaded category encodes membership in one family.
6. Check every ink/step pair before shipping.

The shipped example is one muted sea-green family, `--ui-color-shade-1` through `--ui-color-shade-6`, with `--ui-color-shade-ink-1` through `--ui-color-shade-ink-6`. An app that needs a different hue copies this shape and runs the contrast check.

| Step | Dark fill | Dark ink | Dark ratio | Light fill | Light ink | Light ratio |
| --- | --- | --- | ---: | --- | --- | ---: |
| 1 | `#9cd3c8` | `#211f1a` | 9.85 | `#cee9e3` | `#211f1a` | 12.85 |
| 2 | `#72c0b0` | `#211f1a` | 7.75 | `#a4d6cc` | `#211f1a` | 10.25 |
| 3 | `#4ca996` | `#211f1a` | 5.82 | `#79c3b4` | `#211f1a` | 8.06 |
| 4 | `#469b8a` | `#211f1a` | 4.95 | `#4ca996` | `#211f1a` | 5.82 |
| 5 | `#337164` | `#f7f6f3` | 5.27 | `#2f6a5e` | `#f7f6f3` | 5.81 |
| 6 | `#234d45` | `#f7f6f3` | 8.76 | `#234d45` | `#f7f6f3` | 8.76 |

## Axes and grid

| Token | Points at | Use |
| --- | --- | --- |
| `--ui-color-chart-grid` | border-subtle | Grid lines |
| `--ui-color-chart-axis` | border-default | Axis line |
| `--ui-color-chart-label` | text-secondary | Axis titles |
| `--ui-color-chart-tick` | text-tertiary | Tick labels |

Tick labels use tabular figures and the [formatting](formatting.md) rules. Grid lines are not the only way to read a value; ticks or a tooltip provide the number.
