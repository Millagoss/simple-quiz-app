This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Project Setup Guide

This repository contains a Next.js 15 app using TypeScript, Tailwind CSS v4, and Biome for linting/formatting. Follow the steps below to get up and running.

### 1) Prerequisites
- Node.js: Use Node 20 LTS (Next.js 15 requires Node >= 18.18; Node 20 is recommended).
- Package manager: npm (a `package-lock.json` is present).
- Git (optional) for cloning.
- VS Code extensions (recommended):
  - Tailwind CSS IntelliSense
  - Biome (official) or "Biome for VS Code"

### 2) Install
Clone or download the repository, then install dependencies:

```bash
npm install
```

### 3) Scripts
- Start development server (Turbopack):
  ```bash
  npm run dev
  ```
  App runs at http://localhost:3000

- Build production bundle (Turbopack):
  ```bash
  npm run build
  ```

- Start production server (after build):
  ```bash
  npm start
  ```

- Lint (Biome):
  ```bash
  npm run lint
  ```

- Format (Biome write):
  ```bash
  npm run format
  ```

### 4) Tech Stack & Config
- Framework: Next.js 15 (App Router)
  - Config: `next.config.ts` (default config)
- Language: TypeScript
  - `tsconfig.json` includes:
    - Strict mode enabled
    - Path alias: `@/*` -> `./src/*`
- Styling: Tailwind CSS v4 + PostCSS
  - `postcss.config.mjs` uses plugin `@tailwindcss/postcss`
  - Tailwind v4 prefers no `tailwind.config.js` by default
  - Ensure your global stylesheet imports Tailwind:
    ```css
    /* e.g., in src/app/globals.css */
    @import "tailwindcss";
    ```
- Lint/Format: Biome
  - Config: `biome.json` (recommended rules for Next + React)
  - Commands: `npm run lint`, `npm run format`
- Absolute imports
  - Use `@/` to import from `src`
  - Example: `import Button from "@/components/Button";`

### 5) Project Structure (high level)
- `src/`
  - `app/` — App Router pages (e.g., `app/page.tsx`)
  - Add `components/`, `lib/`, etc., as needed
- `public/` — static assets
- `next.config.ts` — Next.js config
- `tsconfig.json` — TypeScript config (with `@/` alias)
- `postcss.config.mjs` — PostCSS + Tailwind plugin
- `biome.json` — Biome config
- `package.json` — scripts and dependencies

### 6) Common Tasks
- Run locally:
  - `npm run dev` then open http://localhost:3000
  - Edit files in `src/app` (e.g., `app/page.tsx`); the app reloads automatically
- Add a component:
  - Create `src/components/MyComponent.tsx`
  - Import with: `import MyComponent from "@/components/MyComponent";`
- Use Tailwind classes:
  - Add utility classes in JSX, e.g., `<div className="p-4 text-blue-600">...</div>`
  - If styles don’t apply, ensure the global stylesheet is imported in `app/layout.tsx` and contains `@import "tailwindcss";`

### 7) Troubleshooting
- Port 3000 in use:
  - Close the other process, or run: `npx next dev -p 3001`
- Tailwind classes not applying:
  - Ensure your global stylesheet is imported in `app/layout.tsx`
  - Ensure the stylesheet contains `@import "tailwindcss";`
- Type errors during build:
  - Run `npm run lint` and fix issues; TypeScript is strict
- Windows tips:
  - If you juggle Node versions, consider nvm-windows: https://github.com/coreybutler/nvm-windows
  - If native modules (e.g., sharp) fail to install, re-run `npm install` in an elevated terminal and use Node 20 LTS

### 8) Deployment
- Vercel (recommended):
  - Connect the repo on Vercel and deploy. No special config is needed for a standard Next 15 app.
- Self-host:
  - Build: `npm run build`
  - Start: `npm start`
  - Serve behind a reverse proxy if needed

## Further Reading

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
