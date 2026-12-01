# wisp-tooling/wisp-vscode

Monorepo for the Wisp VS Code extensions. Each folder under `packages/` is a separate Marketplace extension.

| Package | Marketplace ID | What it is |
| --- | --- | --- |
| [`packages/wisp-vscode`](packages/wisp-vscode/README.md) | `WispTooling.wisp-vscode` | Helix/Wisp-style modal editing. |

## Development

There is no root `package.json`. Work inside a package:

```sh
cd packages/wisp-vscode
npm ci
npm test
npm run typecheck
npm run compile
```

CI (`.github/workflows/ci.yml`) validates and packages every package on every push. Pushes to `main` publish Marketplace pre-releases of the packages that changed. See [docs/PUBLISHING.md](docs/PUBLISHING.md).

Project guidance for contributors and agents: [AGENT.md](AGENT.md). Security: [SECURITY.md](SECURITY.md). License: [MIT](LICENSE).
