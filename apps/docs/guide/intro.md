# Intro

## Local development

From repo root:

```bash
pnpm install
pnpm --filter @kedi/docs dev
```

## Workspace dependency

Docs depends on `@kedi/ui-react` via:

- `workspace:*`