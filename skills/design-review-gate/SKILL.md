---
name: design-review-gate
description: >-
  Use before handoff when a repeatable, read-only review of a design is needed
  with a standardized report and an explicit approval flag. Triggers on "gate
  this design", "review this design", or "design-review-gate". Alias of
  review-gate with the type fixed to design; all work is delegated to the core
  skill.
alias_of: review-gate
type: design
---

# Design Review Gate

Repository alias wrapper for [`review-gate`](../review-gate/SKILL.md) with the
type fixed to `design`. OpenCode loads this as its own skill id; `alias_of` and
`type` are repository-only metadata read by this repository's validator, not by
OpenCode. It adds no logic of its own: follow the core skill for the workflow,
council protocol, and report contract.

Run from the repository under review; `<toolkit-root>` is the checkout that
contains `skills/`:

```bash
node <toolkit-root>/skills/review-gate/run.js --type design
```
