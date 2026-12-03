# Agent Instructions

## Worktree first (mandatory)

- Before making **any** file change in this repository, create or enter an
  isolated git worktree using the `create-worktree-on-change` skill.
- Never edit, create, delete, or move files in the main checkout. This applies
  to code, documentation, skills, configuration, and generated artifacts.
- If you are already inside a linked worktree, continue there.
- If you are in the main checkout, stop before the first edit and create a
  worktree. Use a short task name, for example:

  ```bash
  node skills/create-worktree-on-change/ensure-worktree.js <task-name>
  ```

  The command prints the worktree path. Use that path as the working directory
  for all subsequent commands.
- If the worktree cannot be created, stop and ask the user. Do not fall back to
  editing the main checkout.
- Read-only commands and inspection are allowed in the main checkout. The rule
  applies as soon as you are about to change something.

## Skills vs. subagents

- Skills are loaded with the **skill tool**, using the skill's `id` (for
  example, `skill` with `id: "idea-discovery"` or
  `id: "solution-brainstorming"`). The id is the skill directory name and is
  case-sensitive; the frontmatter `name` is display-only.
- Agent instructions may reference a skill as `@skill-id`.
- Skills are not agent types. Never pass a skill id to the **subagent** tool
  as its `agent`; it accepts `explore` or `general`. A skill id fails with
  "Unknown agent type".
- Skills that ask the user questions must run in the **main session**.
  Subagents cannot ask the user questions.

## Skill registry

<!-- skill-registry:start -->
- `code-review-gate`
- `create-worktree-on-change`
- `design-review-gate`
- `finish-worktree`
- `idea-discovery`
- `implementation`
- `implementation-planning`
- `pr-lifecycle-monitor`
- `review-and-pr`
- `review-gate`
- `skill-authoring`
- `skill-evals`
- `solution-brainstorming`
- `specs-review-gate`
- `systematic-debugging`
- `test-driven-development`
- `verification-before-completion`
<!-- skill-registry:end -->

## Skill pipeline

- Before any non-trivial creative, planning, or implementation work, load the
  `idea-discovery` skill when the idea or problem is not yet validated.
- Trigger on idea statements such as "I want to…", "I'm thinking about…",
  "Let's build/create/start…", and "help me design…", even when the user does
  not say "brainstorm".
- Follow the pipeline in order: `idea-discovery` (what/why) →
  `solution-brainstorming` (how) → `implementation-planning` (plan and
  architecture) → `implementation` (code) → `review-gate` (read-only review
  report) → `review-and-pr` (commit, push, PR) → `pr-lifecycle-monitor` (watch
  comments and merge state) → `finish-worktree` (clean up locally after the PR
  merges).
- Load `solution-brainstorming` when the user wants to choose an approach, or
  when an idea document already exists and the user asks how to do it.
- Load `implementation-planning` for an execution plan from a documented
  solution; it updates root `ARCHITECTURE.md` and writes `docs/plans/`.
- Load `implementation` for an approved plan; it works task by task and verifies
  each task before marking it complete.
- Load `review-gate` after an artifact is produced and before handoff or PR. It
  runs scripted checks and an advisory council loop, writes a read-only report
  under `docs/reviews/`, and never edits source files or calls `gh`. Its aliases
  (`code-review-gate`, `design-review-gate`, `specs-review-gate`) fix the review
  type and delegate to the core skill.
- Load `review-and-pr` only when the user explicitly authorizes committing,
  pushing, or opening a PR. It enforces the approved `docs/reviews/code.md`
  report from `review-gate` before committing.
- Load `finish-worktree` after a PR is merged to verify the merge, move the
  session to the main checkout, and remove the local worktree and branch. It
  never deletes the remote branch and does not commit, push, or merge.
- Do not skip `idea-discovery` unless the idea is already documented and
  confirmed. Do not start a later stage without its input artifact on disk.
- Do not replace a council skill with a report-generating subagent. If a skill
  cannot be loaded, ask its stage questions directly in the main session.
- See `skills/_docs/README.md` for the full pipeline and each skill's inputs/outputs.
