# wisp-tooling/wisp-vscode

Monorepo for the Wisp VS Code extensions, including published packages and experimental, unpublished packages. Start with the package README for the workflow you want.

| Package | Marketplace ID | What it is |
| --- | --- | --- |
| [`packages/wisp-vscode`](packages/wisp-vscode/README.md) | `WispTooling.wisp-vscode` | Helix/Wisp-style modal editing. |
| [`packages/wisp-pde`](packages/wisp-pde/README.md) | `WispTooling.wisp-pde` | Declarative preset: settings defaults, tmux-style keys and an extension pack including wisp-vscode. |
| [`packages/wisp-helm`](packages/wisp-helm/README.md) | `WispTooling.wisp-helm` (experimental, unpublished) | Agents-only leader-key navigation across sessions and their workspaces/worktrees. Start with its README for limitations and an isolated trial. |

## Development

There is no root `package.json`. Work inside a package:

```sh
cd packages/wisp-vscode
npm ci
npm test
npm run typecheck
npm run compile
```

`packages/wisp-pde` and `packages/wisp-helm` have no dependencies; run `npm test` in either package (plain `node --test`).

CI (`.github/workflows/ci.yml`) validates and packages every package on every push. Pushes to `main` publish Marketplace pre-releases of the existing published packages that changed; experimental Helm is excluded from publishing. See [docs/PUBLISHING.md](docs/PUBLISHING.md).

Project guidance for contributors and agents: [AGENT.md](AGENT.md). Security: [SECURITY.md](SECURITY.md). License: [MIT](LICENSE).
