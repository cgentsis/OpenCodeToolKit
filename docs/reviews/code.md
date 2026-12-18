---
type: code
head: 3ca66cd8e8dc9bf4fb71bdef2f934ce7d105dcf4
scripted_verdict: pass
advisory_notes: ""
approved: true
---
# Review gate report - code

Scripted verdict: **pass** (authoritative; advisory notes cannot change it).
Baseline runner: `verification-before-completion`.
Head: `3ca66cd8e8dc9bf4fb71bdef2f934ce7d105dcf4`.

## Check results

| Check | Result | Output |
| --- | --- | --- |
| npm test | PASS | > opencode-toolkit@0.1.0 test > jest --runInBand  HEAD is now at e6c577d initial HEAD is now at e6c577d initial HEAD is now at e6c577d initial  warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it Preparing worktree (new branch 'new-1797633248867') Preparing worktree (new branch 'reuse-1797633249354') Preparing worktree (new branch 'inside-1797633250126')  Test Suites: 14 passed, 14 total Tests:       133 passed, 133 total Snapshots:   0 total Time:        4.941 s, estimated 5 s Ran all test suites. |
| node --check create-and-review.js | PASS | - |
| node --check finish-worktree.js | PASS | - |
| node --check run-review-pr.js | PASS | - |
| node --check skills/_shared/project-root.js | PASS | - |
| node --check skills/create-worktree-on-change/create-worktree.js | PASS | - |
| node --check skills/create-worktree-on-change/ensure-worktree.js | PASS | - |
| node --check skills/pr-lifecycle-monitor/cleanup.js | PASS | - |
| node --check skills/pr-lifecycle-monitor/monitor.js | PASS | - |
| node --check skills/pr-lifecycle-monitor/reactions.js | PASS | - |
| node --check skills/pr-lifecycle-monitor/wait-for-activity.js | PASS | - |
| node --check skills/review-and-pr/review-pr.js | PASS | - |
| node --check skills/review-gate/check-review-report.js | PASS | - |
| node --check skills/review-gate/run.js | PASS | - |
| node --check skills/skill-authoring/validate-skill-set.js | PASS | - |
| node --check skills/skill-evals/discover.js | PASS | - |
| node --check skills/skill-evals/live.js | PASS | - |
| node --check skills/skill-evals/report.js | PASS | - |
| node --check skills/skill-evals/run-evals.js | PASS | - |
| node --check skills/skill-evals/validate.js | PASS | - |
| node --check skills/test-driven-development/check-tdd-evidence.js | PASS | - |
| node --check skills/verification-before-completion/verify-completion.js | PASS | - |
| node --check test/create-worktree.test.js | PASS | - |
| node --check test/finish-worktree.test.js | PASS | - |
| node --check test/pr-lifecycle-monitor.test.js | PASS | - |
| node --check test/pr-monitor-waiter.test.js | PASS | - |
| node --check test/project-root.test.js | PASS | - |
| node --check test/review-gate-alias-validator.test.js | PASS | - |
| node --check test/review-gate-enforcement.test.js | PASS | - |
| node --check test/review-gate-runner.test.js | PASS | - |
| node --check test/review-pr.test.js | PASS | - |
| node --check test/skill-authoring-validator.test.js | PASS | - |
| node --check test/skill-evals-alias.test.js | PASS | - |
| node --check test/skill-evals.test.js | PASS | - |
| node --check test/test-driven-development-evidence.test.js | PASS | - |
| node --check test/verification-before-completion.test.js | PASS | - |
| git diff --check | PASS | warning: in the working copy of 'skills/verification-before-completion/SKILL.md', LF will be replaced by CRLF the next time Git touches it warning: in the working copy of 'skills/verification-before-completion/verify-completion.js', LF will be replaced by CRLF the next time Git touches it warning: in the working copy of 'test/verification-before-completion.test.js', LF will be replaced by CRLF the next time Git touches it |

## Advisory council appendix

_Placeholder for the Reviewer and Devil's Advocate advisory council questions and findings. Advisory only: these notes cannot change `scripted_verdict` or set `approved`._
