---
name: fledly-download-review
description: Investigate a fall in iPhone downloads, storefront changes or a launch slump using connected App Store Connect totals and Fledly keyword history.
---

# Investigate a decline

1. Identify the tracked app with `get_my_apps`. Ask for an app if ambiguous. Use `get_my_numbers` with `analysis: "download_drop"` only for the requested app. Stop on incomplete data or no overall decline. If disconnected, request aggregate totals for two complete weeks, never credentials.
2. Match complete periods and separate redownloads. Calculate absolute changes and percentages only with positive prior totals. Avoid comparing a partial reporting day to a full one.
3. Check store shifts only where both periods are present. Compare dated rank changes and releases. Lead with net change. Report the largest country losses separately since gains elsewhere can offset them. Check for a prior spike or an isolated weekday gap. Use only returned focus areas and give one follow-up measurement. Never claim a cause from coincident dates.

If Fledly is missing, see the fledly setup skill. Use only visible data. Do not write to the account or spend panel credits.
