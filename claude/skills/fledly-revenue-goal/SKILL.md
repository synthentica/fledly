---
name: fledly-revenue-goal
description: Calculate how many paying users an iOS subscription needs for a monthly revenue goal and compare assumptions with prices from Fledly.
---

# Subscriber target

1. If all numbers are supplied, calculate directly without a tool call. Establish monthly goal, currency and gross or retained basis. For a gross goal use a retained fraction of 1. Ask for the share on retained targets. Never assume a standard fee.
2. Compare monthly subscriptions in the same currency. For competitor examples use `find_young_earners` or `get_app_idea`. Cite each source and store. Distinguish one-time prices, yearly billing, weekly prices and trial offers. Ask for a price when data is missing.
3. Compute ceil(goal / (monthly price × retained fraction)) using positive values and a fraction at most 1. At $9.99 with an illustrative 80% share, $5,000 needs 626 subscribers. Include one sensitivity test and the [interactive calculator](https://fledly.app/app-revenue-calculator/). State that customer acquisition and churn are outside this calculation.

If Fledly is missing, see the fledly setup skill. Use only visible data. Do not write to the account or spend panel credits.
