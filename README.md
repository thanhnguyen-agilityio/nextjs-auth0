# Boost AI Admin

A monorepo for the Boost AI Admin web application, built with [Turborepo](https://turborepo.dev), [Next.js](https://nextjs.org), and [Radix UI Themes](https://www.radix-ui.com/themes).

## Prerequisites

- Node.js v22.22.2
- pnpm 9.0.0

## Getting Started

```bash
pnpm install
pnpm dev
```

The web app runs at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
.
├── apps/
│   └── admin/                  # Next.js web application
├── packages/
│   ├── ui/                   # Shared UI components (Radix UI Themes)
│   ├── hooks/                # Custom React hooks
│   ├── stores/               # Zustand state management
│   ├── services/             # API clients and services
│   ├── constants/            # Shared constants and enums
│   ├── types/                # Shared TypeScript types
│   └── utils/                # Utility functions
├── tooling/
│   ├── eslint-config/        # Shared ESLint configurations
│   ├── typescript-config/    # Shared TypeScript configurations
│   └── jest-config/          # Shared Jest configurations
├── scripts/                  # Workspace scripts
└── docs/                     # Documentation
```

## Package Naming

| Scope         | Location    | Example                           |
| ------------- | ----------- | --------------------------------- |
| `@packages/*` | `packages/` | `@packages/ui`, `@packages/hooks` |
| `@tooling/*`  | `tooling/`  | `@tooling/eslint-config`          |
| No scope      | `apps/`     | `web`                             |

## Dependency Rules

Enforced automatically on `pnpm install`:

- **tooling/** cannot depend on `apps/` or `packages/`
- **packages/** cannot depend on `apps/`
- **apps/** can depend on anything

Run manually: `pnpm check-deps`

## Scripts

| Command            | Description                         |
| ------------------ | ----------------------------------- |
| `pnpm dev`         | Start development server            |
| `pnpm build`       | Build all packages                  |
| `pnpm test`        | Run all tests                       |
| `pnpm lint`        | Lint all packages                   |
| `pnpm check-types` | Type-check all packages             |
| `pnpm format`      | Format all files with Prettier      |
| `pnpm check-deps`  | Validate workspace dependency rules |

## Git Hooks

| Hook           | Action                                                                               |
| -------------- | ------------------------------------------------------------------------------------ |
| **pre-commit** | Runs lint-staged (prettier + eslint + type-check per package)                        |
| **commit-msg** | Enforces [Conventional Commits](https://www.conventionalcommits.org/) via commitlint |
| **pre-push**   | Runs tests and build                                                                 |

## Commit Convention

Commits must follow the format: `type: subject`

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `revert`, `ci`, `perf`

## Tooling

- **Turborepo** - Build orchestration and caching
- **pnpm** - Package manager with workspace support
- **TypeScript** - Type safety
- **ESLint** - Linting
- **Prettier** - Code formatting
- **Jest** - Unit testing
- **Radix UI Themes** - UI component library
- **Zustand** - State management
- **Husky** - Git hooks
- **lint-staged** - Pre-commit file processing
- **commitlint** - Commit message linting

## Architecture & System Flow

### Turborepo Architecture

![Turborepo Architecture](docs/turborepo-architecture.png)

### System Workflow

![System Workflow](docs/system-workflow.png)
