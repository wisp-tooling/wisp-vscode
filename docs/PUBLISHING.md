# Publishing

## Automated publishing (from 2026-12-01)

Azure DevOps global PATs were retired on 2026-12-01, so the manual `vsce login` flow below no longer works. Publishing now runs from `.github/workflows/publish.yml` using Marketplace **Trusted Publishing** (GitHub OIDC). No token is stored anywhere.

Each folder under `packages/` is a separate Marketplace extension under publisher `WispTooling`.

- **Pushes to `main`** publish a Marketplace **pre-release** of every package whose folder changed in that push. To get these, use "Switch to Pre-Release Version" on the extension once; VS Code then auto-updates.
- **Tags `<package>-v<version>`** (e.g. `wisp-vscode-v0.2.0`) publish that package as **stable**. The tag must match the package's `package.json` version.
- **Manual runs** (Actions → Publish → Run workflow) publish the chosen package, or all, as pre-release.
- **Versions:**
  - Each `package.json` holds that package's stable line and must use an even minor version.
  - Pre-releases are `<major>.<minor + 1>.<run number>`, set in CI only and never committed. For example, `0.0.5` gives pre-releases `0.1.<run>`.
- **Setup required:**
  - A Marketplace Trusted Publishing policy on publisher `WispTooling`: owner `wisp-tooling`, repo `wisp-vscode`, workflow `publish.yml`, environment `marketplace`. One policy covers every package.
  - A GitHub environment `marketplace`, restricted to the `main` branch and one tag rule per package (`wisp-vscode-v*`, `wisp-pde-v*`, `wisp-helm-v*`).
- **Gate:** each package job re-runs `npm test` and, where present, `typecheck`, `compile` and the production audit before publishing.
- **README links:** publishing passes `--baseContentUrl`/`--baseImagesUrl` for `packages/<package>`, so relative links in a package README resolve on the Marketplace.
- **Icons:** each package's `icon` is `images/final-wisp-icon.png`, a 256×256 PNG (the Marketplace needs PNG, at least 128×128). Both are resized from `packages/wisp-vscode/images/final-wisp-icon.original.png`, which `.vscodeignore` keeps out of the VSIX. The Marketplace listing shows the latest published version, pre-releases included, so a new icon goes live when it reaches `main`. No version bump is needed.
- **vsce version:** the publish step pins `@vscode/vsce@4.1.1`, because `--oidc` needs 4.1.0 or later and the wisp-vscode lockfile is still on 3.9.1.
- **Dependency updates:** `.github/dependabot.yml` opens grouped monthly PRs for wisp-vscode npm dev dependencies and for GitHub Actions. Merging an npm PR changes `packages/wisp-vscode`, so it publishes a wisp-vscode pre-release. `@types/vscode` is ignored (it must match `engines.vscode`) and so are `@types/node` majors. The pinned `@vscode/vsce@4.1.1` in `publish.yml` is not updated by Dependabot. Dependabot alerts and security updates are enabled in the repo settings, not by this file.

To release a package as stable:
1. Set its `package.json` version (even minor, e.g. `0.2.0`) and update its `CHANGELOG.md`.
2. Commit, then tag `<package>-v0.2.0`.
3. Push `main` and the tag.

To add a package:
1. Add it to `all=(...)`, the tag trigger and the dispatch options in `publish.yml`, and add a job to `ci.yml`.
2. Add a `<package>-v*` tag rule to the `marketplace` environment.
3. If the first OIDC publish fails because the extension ID does not exist yet, upload the CI `.vsix` artifact once from the publisher's Marketplace management page. Later publishes then run from the workflow.

## Manual process (historical, 0.0.1–0.0.5)

This section explains how releases `0.0.1` through `0.0.5` were published, before the repo moved to `packages/`. Paths below are as they were then (the extension now lives in `packages/wisp-vscode/`). It is based on the repo history, the local `.vsix` artifacts, and `vsce show` output. It describes what we have done so far. It is not a recommended future process. See `packages/wisp-vscode/docs/PUBLISHING_CHECKLIST.md` for the target release gate.

## Facts

- Marketplace ID: `WispTooling.wisp-vscode` (display publisher: `Wisp-Tooling`).
  - `package.json` `publisher` was changed from `wisp-tooling` to `WispTooling` in `b9c39b0` because the Marketplace publisher ID differs from the GitHub org name.
- Publishing tool: `@vscode/vsce` as a dev dependency (`npx vsce ...`). `vsce ls-publishers` shows a stored login for `WispTooling`.
- Published versions: `0.0.1` (May 28, 2026) through `0.0.5` (May 29, 2026).
- Releases `0.0.1`–`0.0.5` were built and published by hand from a local machine, before CI existed.
- CI (`.github/workflows/ci.yml`, added after `0.0.5`) runs on every push, PR, and manual dispatch:
  - `npm ci`, `npm test`, `npm run typecheck`, `npm run compile`.
  - `npm audit --omit=dev --audit-level=high`, which fails the build. A full `npm audit` also runs but only reports.
  - `npx vsce package --no-dependencies -o wisp-vscode-<sha>.vsix`, uploaded as a workflow artifact.
  - CI does **not** publish to the Marketplace. It also does not bump versions or tag.
  - `.github/**` is excluded from the package via `.vscodeignore`.
- There is no `vscode:prepublish` script, so `vsce` does **not** compile. `dist/` must be built first with `npm run compile`.
- `.vscodeignore` limits the package to `dist/src/**`, `package.json`, `README.md`, `CHANGELOG.md`, `LICENSE`, `SECURITY.md`, and the icon. `dist/test`, `dist/fixtures`, and `dist/package.json` are excluded.
- `.vsix` files are written to the repo root and are gitignored (`*.vsix`).

## Release steps (as observed)

Each release from `0.0.2` onwards follows this pattern:

1. Commit the feature work on `main`.
2. Build:
   ```sh
   npm run compile
   ```
   The validation gate (`npm test`, `npm run typecheck`, `npm audit`) is listed in the checklist. There is no record of whether it ran for `0.0.1`–`0.0.5`. CI now runs it on every push.
3. Bump the version:
   ```sh
   npm version patch
   ```
   This updates `package.json` and `package-lock.json`. It also creates a commit whose message is the bare version (e.g. `0.0.5`) and an annotated tag `v0.0.5`. All four existing tags match this format.
4. Package:
   ```sh
   npx vsce package
   ```
   This produces `wisp-vscode-<version>.vsix` in the repo root, about 20 seconds after the version commit. CI packages with `--no-dependencies`; manual packaging should probably match.
5. Publish the package to the Marketplace. This can be done either way:
   ```sh
   npx vsce publish --packagePath wisp-vscode-<version>.vsix
   ```
   or by uploading the `.vsix` through the Marketplace publisher management page. The Marketplace "last updated" time for `0.0.5` is about 5 minutes after the `.vsix` was built.
6. Push `main`:
   ```sh
   git push origin main
   ```

`0.0.1` was packaged before this pattern was in place. It has no version commit or `v0.0.1` tag.

## Known gaps

- **No version tags exist.** The local `v0.0.2`–`v0.0.5` tags were never pushed and are gone. Stable releases are now tagged `<package>-v<version>` (see above).
- No GitHub releases have been created, and no `.vsix` artifacts are attached anywhere.
- `private: true` is still set in `package.json`. This does not block `vsce`.
- Validation for `0.0.1`–`0.0.5` and the manual smoke pass (`ADAPTER_SMOKE_CHECKLIST.md`) are not recorded per release. CI now gates every publish.

## Login / credentials (historical)

Not needed any more: publishing uses Trusted Publishing (see above), and Azure DevOps global PATs were retired on 2026-12-01.

`vsce` used a Marketplace Personal Access Token (Azure DevOps, Marketplace › Manage scope). It was stored locally with:

```sh
npx vsce login WispTooling
```

Never commit a token.
