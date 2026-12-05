# Release validation

The starting production release is `e66a5c7b463beebc` from `97a84e6510b879cbd68f8653309a66da9a73837b`. Pages and Cloudflare verified that build. Sentinel candidate asset identity is `d23f823233eb257e`. The verified production staging commands and preliminary gate results are in the validation report.

GitHub branch rules require a pull request and the `Triggle quality gate` status. The PR and squash merge must be marked `[Web only]` to keep the existing Android workflow excluded. Review the PR checks and exact staged candidate SHA before merge. The main push must complete Smart CI, the Pages publish and the trusted Cloudflare mirror. Verify the exact versioned shell, Grade 12 browser paths and representative bilingual routes on the public domain, both fresh and cached. Keep local, PR check, merge, publication and live verification evidence distinct.

For a verified web regression, use the prior Cloudflare release associated with run 47537379888 where the authorized production rollback is available, or revert the offending PR through branch protection and redeploy through the existing workflow. Verify production generation and learning paths again. [Starting production mirror](https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/47537379888)
