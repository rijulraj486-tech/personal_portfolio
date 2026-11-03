# Rijul Raj — Developer Portfolio

[![CI](https://github.com/rijulraj486-tech/personal_portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/rijulraj486-tech/personal_portfolio/actions/workflows/ci.yml)

A responsive personal portfolio showcasing my software development work, technical skills, research interests, and experience.

**Live website:** https://personal-portfolio-three-lime-59.vercel.app/  
**GitHub:** https://github.com/rijulraj486-tech

## Overview

This project is built with Next.js, React, and TypeScript. It presents selected projects and experience while demonstrating practical frontend engineering, state management, API integration, and application structure.

## Features

- Responsive pages for home, about, experience, projects, and contact
- Project catalogue with search/filtering and individual project detail pages
- GitHub profile and public repository integration
- Theme preference controls and shared navigation
- Contact form validation and a server API endpoint
- Reusable components and shared styling foundations
- SEO metadata and accessibility improvements

## Technology stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js 16, React 19 |
| Language | TypeScript |
| State management | Redux Toolkit, React-Redux |
| Data fetching | TanStack Query |
| Styling | CSS, Tailwind CSS tooling |
| API | Next.js Route Handlers, REST |
| Tooling | ESLint, npm, Git, GitHub |

## Getting started

### Requirements

- Node.js 20.9 or later
- npm

### Installation

```bash
git clone https://github.com/rijulraj486-tech/personal_portfolio.git
cd personal_portfolio
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Configure optional variables, then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_GITHUB_USERNAME` | No | GitHub username used for public profile/repository integration. This is public browser configuration, not a secret. |

Keep credentials and private configuration in `.env.local`. Never commit API keys, access tokens, passwords, or other secrets.

## Available scripts

```bash
npm run dev    # Start the development server
npm run lint   # Run ESLint
npm run build  # Create a production build
npm run start  # Serve the production build
```

## Project structure

The application follows the Next.js App Router structure, with route components, reusable UI components, shared data/services, and state-management logic organized into separate areas. See the source folders for the current implementation.

## Contact form note

The contact endpoint validates incoming submissions and returns a structured response. An email delivery provider must be configured separately if submissions should be delivered to an inbox. A successful API response does not necessarily mean an email has been sent.

## Deployment

The site is deployed on Vercel. For your own deployment:

1. Import this repository into Vercel.
2. Configure any required environment variables in project settings.
3. Deploy using the Next.js build configuration.
4. Verify the main routes, GitHub integration, and contact form after deployment.

## Engineering notes

- Automated GitHub Actions checks run ESLint and a production build on pushes and pull requests targeting `main`.
- Keep changes focused and use descriptive commit messages.
- Run `npm run lint` and `npm run build` before submitting significant changes.
- Do not commit generated build output, local environment files, or secrets.

## Author

**Rijul Raj V**  
M.Sc. Computer Science Graduate | Software Developer | AI/ML Enthusiast

- Portfolio: https://personal-portfolio-three-lime-59.vercel.app/
- GitHub: https://github.com/rijulraj486-tech
