# Users Dashboard

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://user-dashboard-space.vercel.app/)
[![Deployed on Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black)](https://vercel.com)

A modern, responsive web application for browsing and managing user information. Built with Next.js and TypeScript, featuring real-time search, detailed user profiles, and a clean, intuitive interface.

**Live Demo:** [https://user-dashboard-space.vercel.app/](https://user-dashboard-space.vercel.app/)

## Features

- **User Management** — Browse and explore user profiles with comprehensive information
- **Real-time Search** — Instantly filter users by name with live search functionality
- **Detailed Views** — View complete user details including address, contact info, and company data
- **Responsive Design** — Optimized for desktop, tablet, and mobile devices

## Tech Stack

| Technology                                                 | Version | Purpose                                                               |
| ---------------------------------------------------------- | ------- | --------------------------------------------------------------------- |
| [Next.js](https://nextjs.org/)                             | 16.1.4  | React framework with App Router for server-side rendering and routing |
| [React](https://react.dev/)                                | 19.2.3  | UI component library                                                  |
| [TypeScript](https://www.typescriptlang.org/)              | 5.x     | Static type checking and enhanced developer experience                |
| [Tailwind CSS](https://tailwindcss.com/)                   | 4.x     | Utility-first CSS framework for styling                               |
| [Jest](https://jestjs.io/)                                 | 30.x    | JavaScript testing framework                                          |
| [React Testing Library](https://testing-library.com/react) | 16.x    | Testing utilities for React components                                |
| [ESLint](https://eslint.org/)                              | 9.x     | Code linting and static analysis                                      |
| [Prettier](https://prettier.io/)                           | 3.x     | Code formatting                                                       |
| [Husky](https://typicode.github.io/husky/)                 | 9.x     | Git hooks for pre-commit checks                                       |
| [lint-staged](https://github.com/okonet/lint-staged)       | 16.x    | Run linters on staged git files                                       |
| [Lucide React](https://lucide.dev/)                        | 0.563.0 | Beautiful, customizable icons                                         |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages and layouts
│   ├── layout.tsx          # Root layout (persistent UI wrapper)
│   ├── page.tsx            # Home page
│   ├── not-found.tsx       # 404 error page
│   └── users/
│       ├── layout.tsx      # Users section layout
│       ├── loading.tsx     # Loading state for users list
│       ├── error.tsx       # Error boundary for users section
│       ├── page.tsx        # Users list page
│       └── [id]/
│           ├── layout.tsx  # User detail layout
│           ├── loading.tsx # Loading state for user detail
│           ├── error.tsx   # Error boundary for user detail
│           ├── not-found.tsx # User not found page
│           └── page.tsx    # User detail page
├── components/             # Reusable UI components
│   ├── features/           # Feature-specific components (FeatureCard)
│   ├── fields/             # Form/display field components
│   ├── layout/             # Layout components (Container)
│   ├── navigation/         # Navigation components (BackLink, HomeLink)
│   ├── status/             # Status components (Error, Loading)
│   ├── ui/                 # Generic UI components (PurpleButton, SearchInput)
│   └── user/               # User-related components (UserCard, UserDetails, UserList)
├── hooks/                  # Custom React hooks
│   └── useUsersData.tsx    # Context hook for user data management
├── lib/                    # Utilities and services
│   ├── api/
│   │   └── users.ts        # API functions for fetching user data
│   ├── fonts.ts            # Font configuration
│   └── services/
│       └── errorService.ts # Error handling utilities
├── styles/
│   └── globals.css         # Global styles and Tailwind imports
└── types/
    └── user.ts             # TypeScript interfaces for user data

__tests__/                  # Jest unit tests
└── ui/                     # Component tests
```

### Special Next.js Files

| File            | Purpose                                                                            |
| --------------- | ---------------------------------------------------------------------------------- |
| `layout.tsx`    | Persistent UI layout that wraps child pages. State is preserved across navigation. |
| `loading.tsx`   | Loading UI shown while page content is being fetched (uses React Suspense).        |
| `error.tsx`     | Error boundary that catches errors in the segment and displays a fallback UI.      |
| `not-found.tsx` | UI shown when a resource is not found (404).                                       |

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm 10.x or higher

### Installation

1. Clone the repository:

```bash
git clone https://github.com/LexSava/users-dashboard.git
cd users-dashboard
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Script          | Command                 | Description                                                     |
| --------------- | ----------------------- | --------------------------------------------------------------- |
| `dev`           | `npm run dev`           | Start Next.js development server with hot reload                |
| `build`         | `npm run build`         | Build the application for production                            |
| `start`         | `npm run start`         | Start the production server (requires `build` first)            |
| `lint`          | `npm run lint`          | Run ESLint to check for code issues                             |
| `format`        | `npm run format`        | Format all files with Prettier                                  |
| `test`          | `npm run test`          | Run Jest unit tests                                             |
| `test:watch`    | `npm run test:watch`    | Run tests in watch mode                                         |
| `test:coverage` | `npm run test:coverage` | Run tests with coverage report                                  |
| `pre-commit`    | `npm run pre-commit`    | Run lint-staged (used by Husky)                                 |
| `prepare`       | `npm run prepare`       | Set up Husky git hooks (runs automatically after `npm install`) |

## Testing

This project uses Jest and React Testing Library for unit testing.

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

### Test Structure

Tests are located in the `__tests__/ui/` directory and follow the naming convention `ComponentName.test.tsx`.

```bash
__tests__/
└── ui/
    ├── BackLink.test.tsx
    ├── CompanyField.test.tsx
    ├── Container.test.tsx
    ├── DetailField.test.tsx
    ├── Error.test.tsx
    ├── FeatureCard.test.tsx
    ├── HomeLink.test.tsx
    ├── Loading.test.tsx
    ├── PurpleButton.test.tsx
    ├── SearchInput.test.tsx
    ├── UserCard.test.tsx
    ├── UserDetails.test.tsx
    └── UserList.test.tsx
```

### Writing Tests

Example test structure:

```tsx
import { render, screen } from "@testing-library/react";
import MyComponent from "@/components/MyComponent";

describe("MyComponent", () => {
  it("renders without crashing", () => {
    render(<MyComponent />);
    expect(screen.getByText("Expected Text")).toBeInTheDocument();
  });
});
```

## CI/CD

This project uses GitHub Actions for continuous integration. The workflow runs on all pull requests to the `main` and `develop` branches.

### Workflow Steps

1. **Checkout** — Clone the repository
2. **Setup Node.js** — Install Node.js 20 with npm caching
3. **Install Dependencies** — Run `npm ci` for clean install
4. **Lint** — Run ESLint checks
5. **Test** — Run Jest unit tests
6. **Build** — Build the production application

### Branch Protection

Pull requests cannot be merged if any of the following checks fail:

- ESLint linting
- Unit tests
- Production build

The workflow configuration is located at `.github/workflows/ci.yml`.

## Deployment

This project is automatically deployed to [Vercel](https://vercel.com) when changes are merged to the `main` branch.

### Live URL

The production application is available at:

**[https://user-dashboard-space.vercel.app/](https://user-dashboard-space.vercel.app/)**

### Deployment Process

1. Create a pull request to the `main` branch
2. GitHub Actions runs CI checks (lint, test, build)
3. Once all checks pass and the PR is approved, merge to `main`
4. Vercel automatically detects the push and triggers a new deployment
5. The updated application is live within minutes

### Preview Deployments

Vercel also creates preview deployments for every pull request, allowing you to test changes before merging to production.

## Pre-commit Hooks

This project uses Husky and lint-staged to run checks before each commit:

- **ESLint** — Lints staged JavaScript/TypeScript files
- **Prettier** — Formats staged files

This ensures code quality and consistency across the codebase. The configuration is in:

- `.husky/pre-commit` — Husky hook configuration
- `.lintstagedrc.mjs` — lint-staged configuration

## API

This application fetches user data from [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a free fake REST API for testing and prototyping.

### Endpoints Used

| Endpoint         | Description                 |
| ---------------- | --------------------------- |
| `GET /users`     | Fetch all users             |
| `GET /users/:id` | Fetch a specific user by ID |

### Data Caching

API responses are cached and revalidated every 60 seconds using Next.js's built-in caching:

```typescript
fetch(url, { next: { revalidate: 60 } });
```

## License

This project is private and not licensed for public distribution.

---

Built with Next.js and TypeScript
