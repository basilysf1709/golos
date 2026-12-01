# Golos automation pull requests

Capy has standing permission to squash-merge pull requests it opens for the
"Golos SEO and AI search pass every 3 days" automation without asking, provided:

- The pull request targets `main` and its title starts with `seo(auto-golos):`.
- Every CI check has passed and none is pending.
- Every Capy review has completed with no open findings, and all actionable
  external review comments have been addressed and their threads resolved.
- Required approvals are satisfied, the pull request is conflict-free, and nobody
  has asked to hold it.
- The merge is guarded against changes to the verified head commit.

Do not enable auto-merge or bypass checks or branch protections. Report the merge
and commit SHA in the automation report. If a condition is not met, leave the pull
request open and report the blocker instead of merging.
