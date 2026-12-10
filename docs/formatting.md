# Data formatting

One format for each kind of value. The default locale is `en-US`. An app **may** translate month and weekday names. It **must not** invent a second shape for the same kind of value.

Wire values (`YYYY-MM-DD`, ISO timestamps) are for attributes and APIs. They are not the display format, except inside a control labeled as a technical value.

## Dates

| Name | Pattern | Example |
| --- | --- | --- |
| Short | `MMM d` | Nov 10 |
| Medium | `MMM d, yyyy` | Nov 10, 2026 |
| Long | `EEEE, MMM d, yyyy` | Tuesday, Nov 10, 2026 |

A date-only value is formatted as a calendar date. It does not shift with the time zone. A timestamp is formatted in the zone the product has chosen (the venue, the user, or UTC) and that zone is named when two zones could be confused.

## Times

The default is 12-hour with lowercase `am` / `pm` and no space: `2:00pm`, `9:05am`.

An app **may** override the clock to 24-hour `HH:mm` (`14:00`) for the whole product. The override is one setting, not a per-screen choice. When 24-hour is on, every display time uses it.

A ruler **may** drop the minutes when they are `00`: `7am`, or `07` in 24-hour mode. That compact form is only for rulers and axis ticks.

Do not use `AM`, `a.m.`, or a space before the meridian in the default clock.

## Ranges

The separator is an en dash, `–` (U+2013).

| Kind | Shape | Example |
| --- | --- | --- |
| Time | No spaces | `2:00pm–6:00pm` |
| Date, same year | Spaces, year once | `Nov 10 – Dec 2, 2026` |
| Date, different years | Year on both sides | `Dec 20, 2026 – Jan 4, 2027` |

If the start and the end are equal, show the value once.

## Durations

| Value | Display |
| --- | --- |
| Hours and minutes | `2h 30m` |
| Whole hours | `2h` |
| Minutes only | `45m` |
| Under a minute, when seconds matter | `m:ss` (`0:45`) |
| Zero | `0m` |

A measured hour total that is not a clock range uses two fraction digits and a unit: `8.50 h`.

## Relative time

| Age | Display |
| --- | --- |
| Under 10 seconds | just now |
| Under 60 minutes | `12m ago` |
| Under 24 hours | `3h ago` |
| Under 7 days | `2d ago` |
| 7 days and older | Medium date |

Future times use `in 12m`, `in 3h`, `in 2d`, then the medium date. A relative time **should** include a tooltip or an accessible description with the medium date and the clock.

## Currency and numbers

| Kind | Rule | Example |
| --- | --- | --- |
| Money | 2 fraction digits, `en-US` grouping | `$1,234.56` |
| Negative money | The minus sits before the symbol | `-$8.00` |
| A delta | A sign before the symbol, and only when the UI is a change | `+$8.00`, `-$8.00` |
| A rate | Up to 4 fraction digits, trailing zeros kept, and the unit in the label | `$62.5000/hr` |

An amount that is not a rate **must not** show more than 2 fraction digits. A rate **must** say it is a rate.

Other numbers use `en-US` grouping and tabular figures. A unit is a word or an abbreviation after the number (`8.50 h`), not an unexplained suffix.

## Person names

| Place | Shape |
| --- | --- |
| Lists, tables, and sort order | `Family, Preferred` when a preferred given name exists, otherwise `Family, Given` |
| Sort key | Family, then preferred or given, case-insensitive |
| Greetings, notifications, and second person | Preferred given name, otherwise the given name |

Do not greet someone with their family name alone. Do not show an unstructured display string when the name parts exist.

## Phone numbers

This spec does not define a phone format. An app that shows phone numbers records the rule in its glossary.
