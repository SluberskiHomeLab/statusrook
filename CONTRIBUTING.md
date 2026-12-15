# Contributing to StatusRook

Start with the [open issues](https://github.com/statusrook/statusrook/issues). Each planning ID identifies a task. Check the prerequisites, scope and acceptance criteria before starting. P0 covers critical path work, P1 is required by stable and P2 is future work.

1. Open a small branch from `stg` and send a focused pull request back to `stg`. Maintainers promote changes to `main` through a separate pull request.
2. Link the issue, describe the expected behavior, include reproducible checks and update the affected docs. Keep changes to credentials, workflows, provider domains and database privileges explicit.
3. For a provider proposal include the official source, polling terms, limitations, rate guidance and synthetic fixtures. Read the [provider policy](docs/providers/README.md) before adding a definition. Never commit customer content, access tokens or vendor incident transcripts.
4. Review the diff and record test evidence before merging. While there is one maintainer, use documented self-review. Require independent review when staffing permits.

Contribute only material you have the right to license under the [license for its path](NOTICE). Retain existing notices and include attribution for third-party material. Report security concerns through [SECURITY.md](SECURITY.md).

By submitting a contribution, you confirm you have the right to submit it under the same license recipients receive for that path. Identify third-party material and its provenance in the PR. No separate contributor license agreement is required.

The full application is distributed under the approved open-source licenses, including features shipped in the public images. Downstream users may modify, redistribute and use it commercially under those licenses. Each release must provide the corresponding source for the exact image revision, including build scripts and the lockfile. Preserve required notices and make the matching source available to remote users of modified builds as required by the [AGPL](LICENSES/AGPL-3.0-only.txt).
