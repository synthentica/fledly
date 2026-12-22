---
name: fledly-idea-finder
description: Find a next iPhone project with Fledly when a solo developer asks for app ideas, a shortlist or an MVP they could test within a deadline.
---

# Find a next iOS project

1. Use the stated constraints. If none are given, state a US, one-developer assumption. Start with `list_app_ideas` for three visible ideas. Report coverage and dates.
2. Fetch `get_app_idea` in the same store for each shortlisted candidate. Compare price evidence, named competitors and review themes. Separate competing apps in other stores. Flag concentrated evidence and missing reviews.
3. Recommend one project conditional on the constraints. Say what a solo builder could test this weekend, what to defer and what would make you stop. If none fit, explain why. For a specific existing concept use fledly-app-idea-validation instead.

If Fledly is missing, see the fledly setup skill. Use only visible data. Do not write to the account or spend panel credits.

For US proven ideas use `constraints` in `list_app_ideas` where available. Pass only requested filters. Supported keys are `solo`, `noAI`, `local`, `organic`, `weeks` (2 or 4) and `goal` (positive monthly USD comparison). Use `compare_ids` for two to five exact proven IDs. Do not silently substitute ideas or change stores. On Free or outside this catalog, assess visible cards manually and label unverified constraints.
