# Time Calculator competitor-parity benchmark and Phase 1 scope

Date: 22 November 2026 (PKT)
Repository: `saqibali49005-ship-it/utility-platform`
Target: `/time-calculator/`
Work branch: `feature/time-calculator-parity-2026-11-22`

## Evidence basis

### User-provided Google mobile screenshots

The supplied mobile screenshots for the query `time calculator` show these domains/pages in the visible first five organic positions, with positions 2–4 varying between the two captures:

- Calculator.net — Time Calculator
- Calculator.net — Time Duration Calculator
- CalculatorSoup — Hours Calculator
- Redcort Software — Free Timecard Calculator
- timeanddate — Time Calculator / Duration Between Two Times and Dates

The screenshots also show a Google AI Overview. These are user-provided mobile captures and establish only the results visible at that moment. They do not prove a fixed ranking, a US-IP result, the desktop order, or the full Top 10.

### Live competitor-page capability inspection

- Calculator.net Time Calculator: time add/subtract using days, hours, minutes and seconds; add/subtract a duration from a starting date/time; expression input supporting duration terms and plus/minus. Page inspected: https://www.calculator.net/time-calculator.html
- Calculator.net Time Duration Calculator: separate duration-between-times and date/time duration use case. Page inspected: https://www.calculator.net/time-duration-calculator.html
- CalculatorSoup Hours Calculator: elapsed shift hours, 12/24-hour clock choice, total break minutes or break start/end settings, optional nearest 5/6/15-minute input rounding, decimal-hour and minute outputs. Page inspected: https://www.calculatorsoup.com/calculators/time/hours.php
- Omni Calculator Time Calculator (supporting benchmark, not a visible Top-3 result in the supplied captures): add/subtract, multiply/divide, up to 20 values, mixed time units, date-time duration, selectable result units. Page inspected: https://www.omnicalculator.com/everyday-life/time
- timeanddate Time Duration: start/end calendar dates and clock times; optional time-zone conversion and workday counting. Page inspected: https://www.timeanddate.com/date/timeduration.html

The user-provided screenshots are the basis for the visible Google mobile result set. Public page inspection is the basis for the feature inventory above. No paid SERP data has been obtained.

## Current shipped baseline (read from main)

- `time-calculator/index.html`: blob `99cb4fe63c487925d94c40c4373cbe3ca99fa3e6`
- `time-calculator-engine.js`: blob `57eb672ec841eea776f7a6ddb2b5c6c03fbe69c1`
- `tests/time-calculator-engine.test.mjs`: blob `906d7a5f7d81b7753f3b4ab4479f2bb0b9186130`
- `tests/time-calculator.browser.mjs`: blob `c5df5a6ffd26ce60146f8f056628abdbc63f8776`

Existing functionality is already in production and must be preserved:
1. Duration between two clock times, with an explicit next-day option.
2. Add/subtract a duration from a base clock time, including previous/next-day display.
3. Multiple duration rows with add/subtract, totals above 24 hours and negative totals.
4. Days/hours/minutes/seconds breakdown, total minutes/seconds, decimal hours, row controls, reset and copy.

Historical merged PRs #60 and #89 already cover the above. Do not rebuild these functions.

## Phase 1 implementation target

Add distinct modes alongside the existing three modes:

1. **Work Hours**: start/end clock entries with explicit 12-hour or 24-hour input format; optional next-day end; total break minutes; optional rounding of start/end inputs to nearest 5, 6 or 15 minutes; report gross time, break deduction, net time and decimal hours. Rounding is a transparent arithmetic option, not payroll/legal-compliance advice.
2. **Date & Time**:
   - Calculate elapsed duration between two local date-time values.
   - Add/subtract a duration (days/hours/minutes/seconds) from a local date-time.
   - Use the browser/device local time zone. Detect nonexistent local times around daylight-saving gaps. Ambiguous repeated fall-back times follow the browser's Date resolution; no cross-zone conversion or workday/holiday counting in this phase.
   - Define one day as 24 elapsed hours for date-time offsets. Do not imply calendar-month/year arithmetic.
3. **Time Expression / Math**: safe parser (never eval) for day/week/hour/minute/second duration terms; addition and subtraction; multiply/divide a duration by a scalar; reject duration×duration and division by zero; selectable output unit (seconds, minutes, hours, days). Explicitly state weeks are 7 days and calendar months/years are not accepted.
4. Preserve all existing modes, defaults, result meanings, canonical URL, existing title and description.

## Explicit non-goals for this phase

- Google Top-3 ranking guarantees.
- Cross-time-zone conversions and workday/holiday counting (separate complexity and scope).
- Full payroll/time-card/weekly scheduling system; the separate timecard intent will not be copied wholesale.
- Calendar month/year duration units.
- New CTR title/description experiment: PR #114 observation hold remains in force.

## Release and acceptance gates

- Implement on this isolated branch only; never edit production `main`.
- Keep page title, meta description, canonical, social metadata and snippet/schema wording unchanged during the active CTR observation hold.
- Add engine unit tests and Playwright browser regression tests for every new mode, invalid inputs, overnight cases, DST cases, date ordering, break larger than gross shift, rounding boundaries, expression precedence, scalar multiply/divide, negative totals, mobile overflow and keyboard accessibility.
- Run the repository Foundation Check and the complete existing Time Calculator browser suite. Existing flows must continue passing.
- Obtain an isolated review preview; verify desktop and mobile in the preview and compare against the feature matrix.
- Keep PR open and unmerged until user reviews the exact preview and explicitly authorizes release. No production merge/deploy in this checkpoint.

## Status at branch start

Audit is sufficiently detailed to define a credible feature-parity target with the supplied mobile SERP and inspected competitors. Exact live US desktop/mobile Top-10 ordering remains unverified: OpenSEO SERP retrieval previously returned insufficient credits, and no credits have been purchased or charged. This does not block implementation of the feature target above, but it limits ranking claims.

**Status: isolated Phase 1 work started. No calculator source changes or deployment are claimed by this document.**
