# Developer Portfolio

Personal software engineering portfolio developed by Olivia Hunter, showcasing software engineering projects, technical skills, education, professional experience, and technical interests.

Built with Next.js, React, TypeScript, and Tailwind CSS, the portfolio provides a responsive, accessible, and maintainable platform for presenting academic and independent software development projects.

## Overview

The portfolio highlights my background in computer science and software engineering, with interests in full-stack development, artificial intelligence, machine learning, cybersecurity, and modern software technologies.

The application combines a reusable frontend architecture with server-side functionality, centralized project data, search engine optimization, and a professional contact system.

## Features

### User Interface
- Responsive desktop, tablet, and mobile layouts
- Light and dark theme support
- Reusable UI components and centralized design system
- Responsive navigation and mobile menu
- Accessible navigation and keyboard interaction
- Custom 404 page

### Portfolio Content
- Professional homepage
- About and education page
- Searchable and filterable project gallery
- Individual project detail pages
- Technical skills and competencies
- Professional and technical experience
- Integrated PDF resume viewer and download
- Professional contact page

### Contact System
- React Hook Form integration
- Client-side and server-side Zod validation
- Next.js contact API route
- Resend email integration
- Honeypot spam protection
- Request size restrictions
- Origin verification
- In-memory rate limiting
- Submission feedback and error handling

### SEO and Branding
- Page-specific metadata
- Open Graph metadata and social sharing image
- Twitter card metadata
- Automatically generated XML sitemap
- Search engine crawler configuration
- Custom SVG favicon
- Apple touch icons
- Static generation of project detail pages

## Technology Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16 |
| Frontend | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Motion |
| Icons | Lucide React, React Icons |
| Theme Management | next-themes |
| Form Management | React Hook Form |
| Validation | Zod |
| Backend | Next.js Route Handlers |
| Email Service | Resend |
| Development Tools | WebStorm, ESLint, npm |
| Version Control | Git, GitHub |
| Planned Deployment | Vercel |

## Featured Projects

| Project | Focus |
|---|---|
| ArchetypeRec | Personalized game recommendation system |
| InnoVision Software | Software development company website prototype |
| Agentic AI Management Consultant Platform | AI-powered consulting and retrieval evaluation |
| Study Buddy | AI-powered computer science learning platform |
| Agentic Data Science System | Multi-agent machine learning workflows |
| TimeFlow | Employee time tracking application |
| Kirby's Barkery | Interactive bakery website |

Individual project pages provide additional information about project objectives, technologies, features, and technical contributions.

## Project Structure

```text
developer-portfolio/
├── public/
│   ├── images/
│   ├── icons/
│   ├── resume/
│   │   └── resume.pdf
│   ├── apple-touch-icon.png
│   └── apple-touch-icon-precomposed.png
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts
│   │   ├── contact/
│   │   ├── experience/
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   ├── resume/
│   │   ├── skills/
│   │   ├── apple-icon.tsx
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── contact/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── projects/
│   │   └── ui/
│   ├── data/
│   ├── lib/
│   └── types/
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## Application Architecture

The application follows a modular architecture using the Next.js App Router.

- **App:** Application routes, page layouts, metadata, and API endpoints.
- **Components:** Reusable interface, navigation, project, and contact components.
- **Data:** Centralized portfolio, education, project, experience, and skills data.
- **Lib:** Shared utilities, configuration, validation, and rate limiting.
- **Types:** Shared TypeScript type definitions.
- **Public:** Static images, branding assets, and resume documents.

Server and client components are used according to their responsibilities to support maintainability, performance, and interactive functionality.

## Getting Started

### Prerequisites

The project has been developed and tested using:

- Node.js 22.14.0
- npm 10.9.2
- Git

### Installation

From the project root, install dependencies:

```bash
npm ci
```

### Environment Variables

Create a local environment configuration file:

```bash
cp .env.example .env.local
```

Configure the following variables in `.env.local`:

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=
CONTACT_EMAIL=
CONTACT_FROM_EMAIL="Olivia Hunter Portfolio <onboarding@resend.dev>"
```

| Variable | Description |
|---|---|
| NEXT_PUBLIC_SITE_URL | Base URL used for website metadata and SEO |
| RESEND_API_KEY | Private Resend API credential |
| CONTACT_EMAIL | Recipient address for contact form submissions |
| CONTACT_FROM_EMAIL | Authorized sender address used by Resend |

A valid Resend API key and authorized sender configuration are required for email delivery. Resend's test sender is subject to account and recipient restrictions.

Never commit actual credentials or the `.env.local` file to version control.

### Development Server

```bash
npm run dev
```

Open http://localhost:3000 in a web browser.

## Available Commands

| Command | Description |
|---|---|
| npm ci | Install dependencies from the lock file |
| npm run dev | Start the development server |
| npm run lint | Run ESLint |
| npm run typecheck | Run TypeScript validation |
| npm run build | Generate an optimized production build |
| npm run start | Start the production server |
| npm audit | Check dependencies for known vulnerabilities |

## Production Build

Run the complete verification process:

```bash
npm run lint && npm run typecheck && npm run build
```

Start the production server:

```bash
npm run start
```

The production build includes statically generated portfolio pages, dynamic project routes, SEO resources, branding assets, and a server-side contact API.

## Testing and Quality Assurance

The application has undergone local verification covering:

- Production build reproducibility
- TypeScript type checking
- ESLint validation
- Responsive website layouts
- Light and dark themes
- Navigation and project filtering
- Keyboard accessibility
- Contact form validation and email delivery
- API request restrictions and rate limiting
- Custom error page behavior
- SEO metadata and sitemap generation
- Branding asset generation
- Dependency security auditing

Browser verification has been performed using Safari.

## Security Considerations

The contact API implements multiple safeguards, including:

- Server-side input validation
- Request body size restrictions
- Content type verification
- Origin verification
- Honeypot spam detection
- In-memory request rate limiting
- Server-side email credential management

The in-memory rate limiter operates independently within each server instance. Its state may reset when an instance restarts and is not shared across distributed deployment instances.

Additional infrastructure-level protection may be appropriate for production deployments.

Environment variables containing private credentials must remain outside version control.

### Production Deployment Verification

The initial successful production deployment completed on December 20, 2026.

#### Initial Production Deployment

| Deployment Metric | Recorded Result |
|---|---|
| Commit | `9e29fde` |
| Workflow run | #1 |
| Build job | Successful |
| Deployment job | Successful |
| Total jobs passed | 2 of 2 |
| Build job duration | 38 seconds |
| Deployment job duration | 11 seconds |
| Total workflow duration | 1 minute, 12 seconds |
| Deployment artifact | Generated successfully |

The initial deployment produced non-blocking GitHub Actions runtime deprecation warnings. Workflow action versions were subsequently updated to improve runtime compatibility.

#### Updated Production Deployment

The deployment following the GitHub Actions runtime compatibility update also completed successfully.

| Updated Deployment Metric | Recorded Result |
|---|---|
| Commit | `29a33d3` |
| Workflow run | #2 |
| Deployment status | Successful |
| Total workflow duration | 1 minute, 10 seconds |
| Deployment branch | `github-pages` |

Both production workflow runs ultimately completed successfully, confirming that the automated build and deployment pipeline is operational.

These measurements represent recorded deployment results and may vary between future workflow runs.

Current deployment results are available through the [GitHub Actions Workflow History](https://github.com/Olivia883/developer-portfolio/actions).

## Author

**Olivia Hunter**

Software Engineering Graduate Student

- Master of Science in Software Engineering — San José State University
- Bachelor of Science in Computer Science — Sonoma State University

### Professional Links

- [GitHub](https://github.com/Olivia883)
- [LinkedIn](https://www.linkedin.com/in/olivia-hunter-13901b325/)

## Copyright

Copyright © 2026 Olivia Hunter.

All rights reserved.
