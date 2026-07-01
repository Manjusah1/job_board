# Technical Overview & AI Implementation Guide

This document describes the architectural decisions, UX approach, and AI implementation specifics behind the **OrbitJobs** application.

## 1. Architectural Decisions

**Vite + React (Vanilla JS/JSX)**
We opted for React utilizing standard Javascript and Vite. This stack offers the fastest local development startup time and immediate HMR (Hot Module Replacement), which is ideal for a fast-paced assessment task. The lack of standard routing (e.g. React Router) was intentional: by relying on conditional rendering (`selectedJob !== null`), we achieve instant sub-views (the modal) without full page reloads, offering a highly responsive UX.

**CSS Variable Driven Design**
The styling in `index.css` is completely vanilla, yet structured like a modern design system. It uses CSS variables (`--bg-color`, `--btn-primary`) to maintain consistency. Using vanilla CSS guarantees zero build-tool bloat (no PostCSS plugins, no Tailwind processing), staying true to the requirement of focusing on pure frontend aesthetic implementation logic.

## 2. UX & Feature Details

**Premium Dark Mode Aesthetic**
- **Colors**: Uses a GitHub-inspired deep dark palette `#0d1117` and `#161b22`, offset by a vibrant `#58a6ff` accent color for interaction cues.
- **Glassmorphism**: The sticky header employs `backdrop-filter: blur(10px)` with partial opacity to seamlessly overlay content as the user scrolls.
- **Micro-Animations**: Custom `@keyframes fadeIn` and transitions provide physical weight to components. Hovering buttons changes background tints while providing a subtle `transform: translateY(-1px)` lift.

**Core Workflow**
1. **Discovery**: Users browse the job board via dynamic tags and meta-information.
2. **Filtering**: Real-time filtering utilizing React's `useMemo` hooks ensure that DOM repaints only occur when filter dependencies change. 
3. **Application**: The `JobDetailsModal` encapsulates both the reading of the job requirements and the application form, meaning the user never context-switches to another browser tab.

## 3. The CI/CD Pipeline

We implemented a robust `.github/workflows/deploy.yml` using GitHub Actions.

1. **Trigger**: Executes strictly on pushes to the `main` branch.
2. **Environment**: Boots up an `ubuntu-latest` runner.
3. **Actions**: 
   - Uses `actions/checkout@v4` to pull code.
   - Installs Node 20 and runs `npm install`.
   - Uses the official Vercel CLI via `npm install --global vercel@latest`.
   - Automates deployment using prebuilt Vercel tokens injected via GitHub Secrets (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`).

This ensures a fully automated, immutable deployment lifecycle strictly tied to version control.
