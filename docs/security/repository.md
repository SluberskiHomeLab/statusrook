# Repository access and review

The app repository is public, including source, pull requests, issues and release evidence. The project website has a separate private source repository. The app builds from its public checkout and its declared upstream dependencies. Keep site source, editorial material, private pilot configuration and production credentials out of app branches, logs and artifacts.

The active rules on `main` and `stg` require a pull request, the current GitHub Actions **Application checks** result, an up-to-date branch and resolved review conversations. Both branches prohibit force-push and deletion. A separate rule prohibits changes and deletions to existing `v*` tags. Keep feature work based on `stg` and promote through a PR to `main`. While there is one maintainer, record a self-review of the final diff and successful checks in each PR before merging. The rule has zero required approving reviewers to support that workflow. Move to independent review when another maintainer is available.

Fork contributions run under `pull_request` with read-only `contents` permissions, and checkout credentials are disabled. GitHub withholds Actions secrets on public fork pull requests. Registry jobs are restricted to trusted pushes in the source repository, and stable promotion is a main-only dispatch. Publisher credentials belong to the branch-restricted environments described in [CI and releases](../../.github/WORKFLOWS.md). GitHub documents its [fork pull request protections](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflows-in-forked-repositories).

## Verify the controls

```sh
GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null GIT_TERMINAL_PROMPT=0 \
  git -c credential.helper= ls-remote https://github.com/statusrook/statusrook.git refs/heads/main refs/heads/stg
gh api repos/statusrook/statusrook/rules/branches/main
gh api repos/statusrook/statusrook/rules/branches/stg
gh api repos/statusrook/statusrook/actions/permissions/workflow
gh secret list --repo statusrook/statusrook
```

Use an authenticated maintainer account for the last four commands. Compare the workflow triggers and environment rules with the access boundaries above. Report vulnerabilities through [SECURITY.md](../../SECURITY.md).
