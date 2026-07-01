# OrbitJobs | Premium AI Job Board

This repository contains **OrbitJobs**, an AI-generated Job Board application built using **Vite, React, and Vanilla CSS**. It features a modern, premium design with dark mode, animations, and responsive layouts.

## Assessment Requirements

This project fulfills the following requirements:
1. **AI Job Board**: Built dynamically focusing on UX (micro-animations, deep premium dark aesthetics, glassmorphism headers).
2. **Push to GitHub**: Ready for deployment via standard `git push`.
3. **CI/CD Pipeline**: GitHub Actions workflow included in `.github/workflows/deploy.yml` for automated Vercel deployment.
4. **Deploy to Vercel**: Pipeline points to a Vercel project seamlessly.
5. **Documentation**: Thorough AI-generated docs included.

## Quick Start (Local Development)

To run this project locally:

\`\`\`bash
# Install dependencies
npm install

# Run the local Vite dev server
npm run dev

# Build for production
npm run build
\`\`\`

## Features

- **Dynamic Search & Filter**: Real-time filtering using React `useMemo` hooks.
- **Sleek Modal Views**: An immersive job details and application modal.
- **Modern Tech Stack**: React (App.jsx), Vite (Fast bundling), and CSS Variables + Keyframes for UI styling.

## CI/CD Pipeline Setup

To set up the Vercel deployment via GitHub actions, you will need to add the following secrets to your GitHub repository (`Settings > Secrets and variables > Actions`):
- \`VERCEL_TOKEN\`: Your Vercel Personal Access Token.
- \`VERCEL_ORG_ID\`: Your Vercel Organization ID.
- \`VERCEL_PROJECT_ID\`: Your Vercel Project ID.

Once configured, pushing to the \`main\` branch will trigger a production build and deployment to Vercel.

## Further Documentation

Please refer to the [\`docs/OVERVIEW.md\`](./docs/OVERVIEW.md) directory for comprehensive details covering component architecture and AI approach.
