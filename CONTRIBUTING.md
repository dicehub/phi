# Contributing to Phi

Thank you for helping improve Phi.

## Before you start

- Search the [GitHub issues](https://github.com/dicehub/phi/issues) for related work.
- Open an issue before a large change or a public API change.
- Report security problems privately as described in [SECURITY.md](./SECURITY.md).

## Requirements

- Node.js 22.12.0 or later
- pnpm 10.26.0

Enable the repository version of pnpm with Corepack:

```bash
corepack enable
corepack install
```

Install the workspace dependencies:

```bash
pnpm install --frozen-lockfile
pnpm --filter @dicehub/phi-docs-astro exec playwright install chromium
```

## Development workflow

1. Fork the repository and create a branch from `dev`.
2. Keep each change focused.
3. Add or update tests when behavior changes or a bug is fixed.
4. Update the documentation when the public API or behavior changes.
5. Use a [Conventional Commit](https://www.conventionalcommits.org/) message.
6. Open a draft pull request against `dev`.

The GitLab repository is canonical. Maintainers transfer accepted GitHub contributions to GitLab and update the
GitHub mirror.

## Changesets

Add a Changeset for a change that affects the published `@dicehub/phi` package:

```bash
pnpm changeset
```

Select `patch` for compatible fixes and `minor` for compatible features. Discuss breaking changes in an issue
before implementation. Documentation, test, and internal build changes usually do not need a Changeset.

## Checks

Run the full local gate before you request review:

```bash
pnpm --filter @dicehub/phi build
pnpm lint
pnpm typecheck
pnpm test
pnpm --filter @dicehub/phi validate:package
pnpm --filter @dicehub/phi-docs-astro build
pnpm --filter @dicehub/phi-docs-astro test:markdown
```

On Node.js 22, set `NODE_OPTIONS=--experimental-strip-types` before you run the gate.

The default local browser run uses Chromium. To run the cross-browser suites,
install the other engines once with
`pnpm --filter @dicehub/phi-docs-astro exec playwright install firefox webkit`.

| When | Command in the repository root | Coverage |
|---|---|---|
| During development | `pnpm --filter @dicehub/phi-docs-astro test:e2e:changed` | Tests that Playwright identifies as changed since `origin/dev` |
| Branch pushes | `pnpm --filter @dicehub/phi-docs-astro test:e2e:quick` | All Chromium cases and the Firefox and WebKit cases tagged `@smoke` |
| Before merge or release | `pnpm --filter @dicehub/phi-docs-astro test:e2e:full` | All Chromium cases and every case in the Firefox and WebKit file list |

Playwright cannot trace every dependency in the built docs. Use the full run
for shared components, styles, or infrastructure. GitLab runs the full suite
for merge requests, `dev`, the default branch, tags, and scheduled pipelines.
An open merge request replaces the feature branch pipeline on push.

Keep interaction, layout and hydration checks in Playwright. Check static
headings, snippets and API tables in `src/lib/*.test.mjs` in the docs package.
The `test:markdown` command checks both HTML and Markdown after the docs build.
For cross-browser behavior, add the spec to `smokeSpecs` in `playwright.config.ts`
and tag the cases that need to run on every branch push with `@smoke`.

Docs analytics is optional. The build includes the Umami tracker only when both
`PUBLIC_UMAMI_SCRIPT_URL` and `PUBLIC_UMAMI_WEBSITE_ID` are set. Maintainers supply
these values through protected GitLab CI variables with environment scope `*`,
so the `verify-package` build can read them before deployment. The values become
public in the generated HTML; never use an admin token here.

The docs site sends page views only from `phi-ui.com` and `www.phi-ui.com`.
Local and preview hosts do not send analytics. Playwright builds use dummy
analytics values and intercept tracker and collector requests in the analytics
tests, so test visits do not enter live statistics.

## Releases

GitLab CI publishes releases after all checks pass. See
[RELEASING.md](./RELEASING.md) for the release checks, protected tags, npm
channels, and the planned change to npm token support.

## License

By submitting a contribution, you agree that it can be distributed under the [MIT license](./LICENSE).
