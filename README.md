# Developer Portfolio

Personal software engineering portfolio developed by Olivia Hunter, showcasing software engineering projects, technical skills, education, professional experience, and technical interests.

Built with Next.js, React, TypeScript, and Tailwind CSS, the portfolio provides a responsive, accessible, and maintainable platform for presenting academic and independent software development projects.

## Live Website

[Visit My Developer Portfolio](https://olivia883.github.io/developer-portfolio/)

The public portfolio is hosted on GitHub Pages and automatically deployed through GitHub Actions.

## Overview

The portfolio highlights my background in computer science and software engineering, with interests in full-stack development, artificial intelligence, machine learning, cybersecurity, and modern software technologies.

The application combines a reusable frontend architecture, centralized portfolio data, search engine optimization, responsive design, and professional contact functionality.

The repository maintains both the original full-stack implementation and a static implementation optimized for public deployment.

## Repository Architecture

| Branch | Purpose |
|---|---|
| `main` | Original full-stack application and primary development reference |
| `github-pages` | Static portfolio implementation and automated public deployment |

### Main Branch

The default `main` branch preserves the original full-stack application, including:

- Next.js server-side functionality
- Contact API route
- Resend email integration
- Client-side and server-side validation
- Request security and spam protection
- In-memory rate limiting
- Dynamically generated branding assets
- Local development and production server support

### GitHub Pages Branch

The `github-pages` branch contains the publicly deployed implementation, including:

- Next.js static export configuration
- GitHub Pages-compatible routing
- Repository-specific asset paths
- Pre-generated branding assets
- Static sitemap and crawler configuration
- Email draft-based contact functionality
- Automated GitHub Actions deployment
- HTTPS-enabled public hosting

The static implementation does not require a running application server, private API credentials, or server-side email processing.

For detailed static configuration and deployment documentation, see the [GitHub Pages Branch README](https://github.com/Olivia883/developer-portfolio/blob/github-pages/README.md).

## Features

### User Interface

- Responsive desktop, tablet, and mobile layouts
- Light and dark theme support
- Reusable UI components
- Centralized design system
- Responsive navigation and mobile menu
- Accessible navigation and keyboard interaction
- Custom 404 page
- Consistent typography, spacing, and visual styling

### Portfolio Content

- Professional homepage
- About and education page
- Searchable and filterable project gallery
- Individual project detail pages
- Technical skills and competencies
- Professional and technical experience
- Integrated PDF resume viewer and download
- Professional contact page
- GitHub and LinkedIn integration

### Full-Stack Contact System

Available in the `main` branch:

- React Hook Form integration
- Client-side and server-side Zod validation
- Next.js contact API route
- Resend email integration
- Honeypot spam protection
- Request size restrictions
- Origin verification
- In-memory rate limiting
- Submission feedback and error handling
- Server-side credential management

### Public Contact System

Available in the deployed `github-pages` branch:

- Validated contact form
- Required field validation
- Message character limits
- Email draft generation
- Email client integration
- Direct email contact option
- GitHub and LinkedIn contact links

The public contact form prepares an email draft using the visitor's configured email application. Messages are not automatically submitted or delivered by the website.

### SEO and Branding

- Page-specific metadata
- Open Graph metadata
- Social sharing image
- Twitter card metadata
- XML sitemap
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
| Continuous Integration | GitHub Actions |
| Public Hosting | GitHub Pages |
| Deployment Architecture | Static Site Export |

Server-side contact processing and Resend integration are retained in the original full-stack implementation.

## Portfolio Projects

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

[Explore All Projects](https://olivia883.github.io/developer-portfolio/projects/)

## Website Pages

| Page | Description |
|---|---|
| Home | Professional introduction, featured projects, and technical skills |
| About | Educational background, technical interests, and professional goals |
| Projects | Searchable and filterable project gallery |
| Project Details | Individual project information and technical contributions |
| Skills | Technical skills, technologies, and competencies |
| Experience | Professional and technical experience |
| Resume | PDF resume viewer and download |
| Contact | Professional contact information and contact form |
| 404 | Custom error page and recovery navigation |

## Project Structure

The following structure represents the original full-stack implementation on the `main` branch.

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

The static deployment branch additionally contains a GitHub Actions workflow and pre-generated branding assets, while excluding server-only application routes.

## Application Architecture

The application follows a modular architecture using the Next.js App Router.

| Directory | Responsibility |
|---|---|
| `src/app` | Application routes, layouts, metadata, and API endpoints |
| `src/components` | Reusable interface and application components |
| `src/data` | Centralized portfolio content |
| `src/lib` | Utilities, configuration, validation, and rate limiting |
| `src/types` | Shared TypeScript type definitions |
| `public` | Static assets, branding, and resume documents |

Server and client components are used according to their responsibilities to support maintainability, performance, and interactive functionality.

### Design System

The reusable design system includes:

- Buttons
- Cards
- Badges
- Layout containers
- Section headings
- Theme management
- Social media links
- Responsive navigation components

Centralized styling supports consistent visual presentation across application pages.

### Data Management

Portfolio content is maintained separately from presentation components.

| File | Responsibility |
|---|---|
| `src/data/projects.ts` | Project information and filtering utilities |
| `src/data/skills.ts` | Technical skills and competencies |
| `src/data/education.ts` | Educational background |
| `src/data/experience.ts` | Professional and technical experience |
| `src/data/about.ts` | Professional introduction and interests |
| `src/data/navigation.ts` | Navigation configuration |
| `src/lib/constants.ts` | Website configuration and shared constants |

This separation simplifies content updates and reduces duplication throughout the application.

## Getting Started

### Prerequisites

The project has been developed and tested using:

- Node.js 22.14.0
- npm 10.9.2
- Git

### Clone Repository

```bash
git clone https://github.com/Olivia883/developer-portfolio.git
cd developer-portfolio
```

### Select Implementation

For the original full-stack application:

```bash
git switch main
```

For the publicly deployed static implementation:

```bash
git switch github-pages
```

### Installation

Install dependencies from the project root:

```bash
npm ci
```

## Environment Variables

Environment variables are used by the original full-stack implementation.

Create a local environment configuration file if one does not already exist:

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
| `NEXT_PUBLIC_SITE_URL` | Base URL used for website metadata and SEO |
| `RESEND_API_KEY` | Private Resend API credential |
| `CONTACT_EMAIL` | Recipient address for contact form submissions |
| `CONTACT_FROM_EMAIL` | Authorized sender address used by Resend |

A valid Resend API key and authorized sender configuration are required for server-side email delivery.

Resend's test sender is subject to account and recipient restrictions.

Never commit actual credentials or the `.env.local` file to version control.

The static `github-pages` implementation does not require these environment variables for public deployment.

## Local Development

### Full-Stack Implementation

Switch to the main branch:

```bash
git switch main
npm ci
npm run dev
```

Open:

http://localhost:3000

### Static Implementation

Switch to the GitHub Pages branch:

```bash
git switch github-pages
npm ci
npm run dev
```

Open:

http://localhost:3000/developer-portfolio/

## Available Commands

| Command | Description |
|---|---|
| `npm ci` | Install dependencies from the lock file |
| `npm run dev` | Start the development server |
| `npx --no-install next typegen` | Generate Next.js route types |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript validation |
| `npm run build` | Generate an optimized production build |
| `npm run start` | Start the full-stack production server |
| `npm audit` | Check dependencies for known vulnerabilities |

The `npm run start` command is intended for the original full-stack implementation. The static implementation generates files for static hosting instead.

## Production Build

### Full-Stack Build

On the `main` branch:

```bash
npx --no-install next typegen
npm run lint
npm run typecheck
npm run build
```

Start the production server:

```bash
npm run start
```

The production build includes statically generated portfolio pages, project detail routes, SEO resources, branding assets, and a server-side contact API.

### Static Production Build

On the `github-pages` branch:

```bash
npx --no-install next typegen
npm run lint
npm run typecheck
npm run build
```

The static production build generates deployable website files in:

```text
out/
```

The exported website is deployed through GitHub Actions without requiring a persistent application server.

## Deployment

### Hosting Platform

The public developer portfolio is hosted on GitHub Pages.

| Configuration | Value |
|---|---|
| Hosting | GitHub Pages |
| Deployment method | GitHub Actions |
| Default repository branch | `main` |
| Deployment branch | `github-pages` |
| Deployment environment | `github-pages` |
| Application output | Static export |
| Output directory | `out/` |
| Base path | `/developer-portfolio` |
| HTTPS | Enabled |
| Custom domain | Not configured |
| Server-side email processing | Not used in public deployment |

### Public Website

https://olivia883.github.io/developer-portfolio/

### Automated Deployment Pipeline

The GitHub Actions workflow performs the following operations:

1. Check out the deployment branch.
2. Configure Node.js.
3. Configure GitHub Pages.
4. Install locked project dependencies.
5. Generate Next.js route types.
6. Run ESLint validation.
7. Run TypeScript validation.
8. Generate the static production build.
9. Upload the deployment artifact.
10. Deploy the website to GitHub Pages.

The workflow is triggered automatically when changes are pushed to the `github-pages` branch.

### Deployment Workflow

The deployment workflow is maintained at:

```text
.github/workflows/deploy.yml
```

This file is located on the `github-pages` branch.

[View Deployment Workflow](https://github.com/Olivia883/developer-portfolio/blob/github-pages/.github/workflows/deploy.yml)

### Deployment Environment

The GitHub Pages deployment environment is configured to permit deployment from the `github-pages` branch.

The original `main` branch remains separate to preserve the full-stack application architecture.

The public deployment does not require Resend credentials or additional external hosting services.

### Deployment Monitoring

Workflow execution, build results, deployment results, and deployment artifacts can be reviewed through:

[GitHub Actions Workflow History](https://github.com/Olivia883/developer-portfolio/actions)

## Testing and Quality Assurance

### Development Validation

The application has undergone local verification covering:

- Production build reproducibility
- TypeScript type checking
- ESLint validation
- Responsive website layouts
- Light and dark themes
- Navigation and project filtering
- Keyboard accessibility
- Contact form validation
- Custom error page behavior
- SEO metadata and sitemap generation
- Branding asset generation
- Dependency security auditing

Browser verification has been performed using Safari.

### Full-Stack Contact API Testing

The original full-stack contact implementation has undergone verification covering:

- Valid contact submissions
- Email delivery
- Invalid request handling
- Origin verification
- Request body size restrictions
- Unsupported content types
- Malformed request handling
- Honeypot spam detection
- Request rate limiting
- Submission feedback and error handling

These tests apply to the original server-side implementation rather than the public static website.

### Static Website Testing

The static implementation has undergone local and public production verification.

| Verification | Recorded Result |
|---|---|
| Local static production build | Successful |
| Static build entries | 18 of 18 |
| Local Safari verification | 41 of 41 checks passed |
| Public website verification | 48 of 48 checks passed |
| Project detail pages | 7 of 7 verified |
| Static asset loading | Verified |
| Resume viewing and downloading | Verified |
| Responsive navigation | Verified |
| Light and dark themes | Verified |
| Static contact functionality | Verified |

These results represent completed manual and development verification during the initial production launch.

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

The subsequent deployment following the GitHub Actions runtime compatibility update also completed successfully.

| Updated Deployment Metric | Recorded Result |
|---|---|
| Commit | `29a33d3` |
| Workflow run | #2 |
| Deployment status | Successful |
| Total workflow duration | 1 minute, 10 seconds |
| Deployment branch | `github-pages` |

Both recorded production workflow runs ultimately completed successfully, confirming that the automated build and deployment pipeline is operational.

These measurements represent historical deployment results and may vary between future workflow runs.

Current deployment results are available through the [GitHub Actions Workflow History](https://github.com/Olivia883/developer-portfolio/actions).

### Testing Scope

Testing results reflect the development environment, browser, application versions, and deployment configurations used during verification.

The recorded results do not constitute comprehensive cross-browser certification, formal accessibility certification, or an independent security audit.

## Security and Privacy

### Full-Stack Application Security

The original contact API implements multiple safeguards, including:

- Server-side input validation
- Request body size restrictions
- Content type verification
- Origin verification
- Honeypot spam detection
- In-memory request rate limiting
- Server-side email credential management

The in-memory rate limiter operates independently within each server instance. Its state may reset when an instance restarts and is not shared across distributed deployment instances.

Additional infrastructure-level protection may be appropriate if the full-stack implementation is publicly deployed in the future.

### Static Deployment Security

The publicly deployed static implementation:

- Does not expose a server-side contact API
- Does not require private email API credentials
- Does not automatically transmit contact form submissions
- Uses HTTPS through GitHub Pages
- Generates email drafts through the visitor's email application
- Uses automated build and deployment validation

### Credential Management

Private credentials must remain outside version control.

The repository includes `.env.example` as a configuration template. Actual environment variables and credentials are maintained locally.

### Dependency Management

Project dependencies are managed through npm and the committed package lock file.

Dependency security checks can be performed using:

```bash
npm audit
```

Dependency updates should be reviewed and tested before production deployment.

## Maintenance

### Portfolio Content Updates

| Content | Location |
|---|---|
| Projects | `src/data/projects.ts` |
| Technical skills | `src/data/skills.ts` |
| Education | `src/data/education.ts` |
| Professional experience | `src/data/experience.ts` |
| About information | `src/data/about.ts` |
| Website configuration | `src/lib/constants.ts` |
| Resume | `public/resume/resume.pdf` |
| Global styling | `src/app/globals.css` |

### Public Website Updates

Changes intended for the public website should be made on the `github-pages` branch.

Before committing changes:

```bash
git switch github-pages
git status
npx --no-install next typegen
npm run lint
npm run typecheck
npm run build
git diff --check
```

Review and stage the intended files:

```bash
git add <updated-files>
git commit -m "Describe portfolio update"
git push origin github-pages
```

Replace `<updated-files>` with the actual paths of the files being updated.

GitHub Actions automatically builds and deploys the updated website.

After deployment, review the workflow results and verify the affected public website pages.

### Branch Maintenance

The two branches serve different architectural purposes.

Changes should be reviewed before being transferred between branches to prevent static deployment configuration from unintentionally replacing full-stack functionality.

The `github-pages` branch should not be merged wholesale into `main`.

### Future Maintenance Priorities

- Keep professional experience and education current.
- Add new software engineering projects.
- Update technical skills as experience develops.
- Maintain an up-to-date resume.
- Review dependency security.
- Maintain GitHub Actions runtime compatibility.
- Verify website functionality following significant changes.
- Maintain accurate repository documentation.

## Project Status

| Component | Status |
|---|---|
| Full-stack application | Implemented and locally verified |
| Static portfolio implementation | Implemented |
| Public website | Successfully deployed |
| Automated deployment | Operational |
| Production browser verification | Completed |
| Portfolio documentation | Maintained |
| Future maintenance | Ongoing |

The portfolio is operational and publicly accessible. Future development will focus on content updates, technical improvements, professional experience, and long-term maintenance.

## Author

**Olivia Hunter**

Software Engineering Graduate Student

### Education

- Master of Science in Software Engineering — San José State University (In Progress)
- Bachelor of Science in Computer Science — Sonoma State University

### Technical Interests

- Software Engineering
- Full-Stack Development
- Artificial Intelligence
- Machine Learning
- Cybersecurity
- Web Application Development

### Professional Links

- [Developer Portfolio](https://olivia883.github.io/developer-portfolio/)
- [GitHub](https://github.com/Olivia883)
- [LinkedIn](https://www.linkedin.com/in/olivia-hunter-13901b325/)

## Copyright

Copyright © 2026 Olivia Hunter.

All rights reserved.