# kedi-monorepo

pnpm + Turborepo + TypeScript monorepo template.

## Packages / Apps

- `packages/utils` -> `@cxke/utils` (publishable)
- `packages/ui-react` -> `@cxke/ui-react` (publishable React component library, CSS Modules)
- `apps/docs` -> VitePress docs site (private, not published)

## Requirements

- Node.js >= 20
- pnpm (recommended via corepack)

## Install

```bash
pnpm install
```

## Development

Run docs dev server:

```bash
pnpm --filter @cxke/docs dev
```

Run everything (parallel):

```bash
pnpm dev
```

## Build

```bash
pnpm build
```

## Typecheck

```bash
pnpm typecheck
```

## Versioning & Release (Changesets)

Create a changeset:

```bash
pnpm changeset
```

Local version bump:

```bash
pnpm version-packages
```

Publish (usually in CI):

```bash
pnpm release
```

## Notes

- Publish is configured for public scoped packages via `publishConfig.access=public`.
- React is a peerDependency for `@cxke/ui-react`.
