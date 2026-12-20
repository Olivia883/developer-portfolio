# Olivia Hunter | Developer Portfolio

![Next.js](https://img.shields.io/badge/Next.js-16.5.3-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub_Pages-222222?logo=github)
![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088FF?logo=githubactions&logoColor=white)
![Deployment](https://github.com/Olivia883/developer-portfolio/actions/workflows/deploy.yml/badge.svg?branch=github-pages)

## Overview

A professional software engineering portfolio designed and developed by Olivia Hunter to showcase software development projects, technical skills, education, professional experience, and career interests.

Built with Next.js, React, TypeScript, and Tailwind CSS, the application emphasizes responsive design, reusable components, maintainability, accessibility, performance, and modern software engineering practices.

The repository preserves the original full-stack implementation while maintaining a separate static implementation optimized for public deployment through GitHub Pages.

## Live Website

**Portfolio:** [olivia883.github.io/developer-portfolio](https://olivia883.github.io/developer-portfolio/)

**Repository:** [github.com/Olivia883/developer-portfolio](https://github.com/Olivia883/developer-portfolio)

**Deployment Status:** Successfully Deployed

**Hosting Platform:** GitHub Pages

**Deployment Automation:** GitHub Actions

**Initial Production Deployment:** December 20, 2026

**Public Production Testing:** 48 of 48 manual verification checks passed.

The public portfolio is operational and automatically redeployed when changes are pushed to the `github-pages` branch.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Portfolio Pages](#portfolio-pages)
- [Portfolio Projects](#portfolio-projects)
- [Technical Skills](#technical-skills)
- [Repository Architecture](#repository-architecture)
- [Project Structure](#project-structure)
- [Application Architecture](#application-architecture)
- [Design System](#design-system)
- [Getting Started](#getting-started)
- [Available Commands](#available-commands)
- [Static Export Configuration](#static-export-configuration)
- [Local Production Preview](#local-production-preview)
- [Contact Functionality](#contact-functionality)
- [Deployment](#deployment)
- [Testing and Quality Assurance](#testing-and-quality-assurance)
- [Security and Privacy](#security-and-privacy)
- [Accessibility](#accessibility)
- [Performance](#performance)
- [Search Engine Optimization](#search-engine-optimization)
- [Maintenance](#maintenance)
- [Troubleshooting](#troubleshooting)
- [Project Status](#project-status)
- [Author](#author)
- [Acknowledgments](#acknowledgments)
- [License](#license)

## Features

### Professional Portfolio

- Professional homepage with featured projects.
- Dedicated About page.
- Education and professional experience presentation.
- Interactive software project directory.
- Individual project detail pages.
- Project search and category filtering.
- Categorized technical skills and competencies.
- Integrated PDF resume viewer.
- Resume download and direct PDF access.
- Professional contact information.
- GitHub and LinkedIn integration.

### User Interface

- Responsive desktop, tablet, and mobile layouts.
- Dark and light theme support.
- Persistent theme preferences.
- Responsive navigation and mobile menu.
- Active navigation indicators.
- Reusable user interface components.
- Consistent typography, spacing, and styling.
- Interactive buttons and project cards.
- Accessible form controls.
- Custom 404 page and recovery navigation.

### Software Engineering

- TypeScript-based application development.
- Next.js App Router architecture.
- Modular component organization.
- Centralized portfolio data.
- Reusable design system.
- Static generation of project detail pages.
- React Hook Form and Zod validation.
- ESLint and TypeScript validation.
- Automated production builds.
- Continuous deployment through GitHub Actions.
- Separate full-stack and static implementations.

## Technology Stack

### Core Technologies

| Technology | Purpose |
|---|---|
| Next.js 16.5.3 | Application framework and routing |
| React 19.3.1 | Component-based user interface |
| TypeScript 5.9.3 | Static typing and application development |
| Tailwind CSS 4.3.5 | Responsive styling and design system |
| HTML5 | Semantic document structure |
| CSS3 | Layout and visual presentation |
| JavaScript | Client-side functionality |

### Libraries and Utilities

| Technology | Purpose |
|---|---|
| Lucide React | User interface icons |
| React Icons | Professional and social media icons |
| Motion | Animation capabilities |
| next-themes | Dark and light theme management |
| React Hook Form | Form state management |
| Zod | Schema-based validation |
| Hookform Resolvers | Form validation integration |
| clsx | Conditional class composition |
| Tailwind Merge | Tailwind class merging |
| Resend | Email delivery in the original full-stack implementation |

### Development and Deployment

| Technology | Purpose |
|---|---|
| Node.js 22.14.0 | JavaScript runtime |
| npm 10.9.2 | Dependency management |
| Git | Version control |
| GitHub | Source code management |
| GitHub Actions | Build and deployment automation |
| GitHub Pages | Static website hosting |
| ESLint | Code quality validation |
| WebStorm | Integrated development environment |
| Safari | Browser and production testing |
| Python 3 | Optional local static production preview |

## Portfolio Pages

| Page | Description |
|---|---|
| Home | Professional introduction, featured projects, and technical skills |
| About | Educational background, technical interests, and professional goals |
| Projects | Searchable and filterable software project collection |
| Project Details | Individual project descriptions, technologies, features, and highlights |
| Skills | Categorized technical skills and competencies |
| Experience | Professional and software engineering experience |
| Resume | Integrated PDF viewer and download functionality |
| Contact | Professional contact information and validated email draft form |
| Not Found | Custom error page with recovery navigation |

### Public Routes

All public routes are served under the `/developer-portfolio/` base path.

| Page | Public Route |
|---|---|
| Home | `/developer-portfolio/` |
| About | `/developer-portfolio/about/` |
| Projects | `/developer-portfolio/projects/` |
| Project Details | `/developer-portfolio/projects/[slug]/` |
| Skills | `/developer-portfolio/skills/` |
| Experience | `/developer-portfolio/experience/` |
| Resume | `/developer-portfolio/resume/` |
| Contact | `/developer-portfolio/contact/` |

## Portfolio Projects

The portfolio showcases seven software engineering and development projects covering artificial intelligence, machine learning, full-stack development, frontend development, and web development.

### Featured Projects

#### ArchetypeRec

**Category:** Machine Learning, Full-Stack Development

A personalized game recommendation system designed to provide recommendations based on user preferences.

Highlights:

- Interactive preference-based recommendations.
- Recommendation system integration.
- Backend API integration.
- Recommendation explanations.
- Automated testing.

[View Project](https://olivia883.github.io/developer-portfolio/projects/archetype-rec/)

#### InnoVision Software

**Category:** Web Development, Frontend Development

A conceptual software development company website focused on enterprise software, artificial intelligence, cybersecurity, and application development.

Highlights:

- Professional company website design.
- Responsive user interface.
- Reusable design patterns.
- Organized product and service presentation.
- Modern navigation architecture.

InnoVision Software is a conceptual portfolio project rather than an operating company.

[View Project](https://olivia883.github.io/developer-portfolio/projects/innovision-software/)

#### Agentic AI Management Consultant Platform

**Category:** Artificial Intelligence, Software Engineering

An AI-powered consulting platform developed to support intelligent information retrieval and management consulting workflows.

Highlights:

- Agentic artificial intelligence.
- Large language model integration.
- Multi-domain consulting capabilities.
- Retrieval evaluation.
- Structured evaluation datasets.

[View Project](https://olivia883.github.io/developer-portfolio/projects/agentic-ai-consultant/)

### Additional Projects

#### Study Buddy

**Category:** Artificial Intelligence, Full-Stack Development

An AI-assisted learning platform project designed to support computer science education and programming practice.

Project focus:

- Interactive learning experiences.
- AI-assisted tutoring.
- Programming exercises.
- Personalized hints and feedback.
- Learning progress management.

[View Project](https://olivia883.github.io/developer-portfolio/projects/study-buddy/)

#### Agentic Data Science System

**Category:** Artificial Intelligence, Machine Learning

A multi-agent data science system designed to automate and coordinate machine learning workflows.

Highlights:

- Multi-agent workflow coordination.
- Data analysis and preprocessing.
- Machine learning model training.
- Model evaluation and validation.
- Data leakage prevention.

[View Project](https://olivia883.github.io/developer-portfolio/projects/agentic-data-science/)

#### TimeFlow

**Category:** Full-Stack Development, Software Engineering

An employee time tracking application designed to support workforce management and administrative workflows.

Highlights:

- Employee management.
- Timesheet tracking.
- Paid time off management.
- Backend API development.
- Relational database integration.

[View Project](https://olivia883.github.io/developer-portfolio/projects/timeflow/)

#### Kirby's Barkery

**Category:** Frontend Development, Web Development

An interactive bakery website focused on responsive design and customized product experiences.

Highlights:

- Responsive website development.
- Interactive product customization.
- Dynamic user interface functionality.
- Organized menu presentation.
- Client-side JavaScript development.

[View Project](https://olivia883.github.io/developer-portfolio/projects/kirbys-barkery/)

## Technical Skills

The portfolio organizes technical skills into eight primary categories.

### Programming Languages

- Python
- Java
- JavaScript
- TypeScript
- SQL
- Bash
- C++ (familiarity)

### Frontend Development

- HTML5
- CSS3
- React
- Next.js
- Tailwind CSS

### Backend Development

- Node.js
- Express.js
- FastAPI
- REST APIs

### Database Management

- MySQL
- SQLite

### Artificial Intelligence and Machine Learning

- Generative AI
- Agentic AI
- Large language models
- TensorFlow
- PyTorch
- Scikit-learn
- LangSmith

### Data Science and Visualization

- NumPy
- Pandas
- Matplotlib
- Tableau

### Cloud Computing and DevOps

- Amazon Web Services
- Docker
- Jenkins
- CI/CD pipelines

### Development Tools and Testing

- Git
- GitHub
- Linux
- pytest
- WebStorm
- PyCharm

## Repository Architecture

The repository maintains two branches with distinct architectural responsibilities.

| Branch | Purpose | Deployment |
|---|---|---|
| `main` | Original full-stack application | Local full-stack development |
| `github-pages` | Static production implementation | Public GitHub Pages website |

### Main Branch

The default `main` branch preserves the original full-stack implementation, including:

- Next.js server-side functionality.
- Contact API route.
- Resend email integration.
- Server-side request validation.
- In-memory rate limiting.
- Spam prevention mechanisms.
- Environment variable configuration.
- Dynamically generated branding assets.
- Local development and production server support.

The original full-stack implementation is not deployed through GitHub Pages.

[View Main Branch Documentation](https://github.com/Olivia883/developer-portfolio/blob/main/README.md)

### GitHub Pages Branch

The `github-pages` branch contains the publicly deployed static implementation, including:

- Next.js static export configuration.
- GitHub Pages-compatible routing.
- Repository-specific asset paths.
- Statically generated portfolio pages.
- Pre-generated branding assets.
- Client-side contact form validation.
- Email draft functionality.
- Automated GitHub Actions deployment.
- Production sitemap and crawler configuration.

The static implementation does not require a running application server, database, private email API credentials, or additional hosting service.

The two branches are maintained separately to preserve their respective architectures.

## Project Structure

The following structure represents the primary source files in the `github-pages` branch.

```text
developer-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── icons/
│   ├── images/
│   │   ├── profile/
│   │   └── projects/
│   ├── resume/
│   │   └── resume.pdf
│   ├── apple-touch-icon.png
│   ├── apple-touch-icon-precomposed.png
│   ├── favicon.svg
│   └── opengraph-image.png
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── experience/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   ├── [slug]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── resume/
│   │   │   └── page.tsx
│   │   ├── skills/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── contact/
│   │   │   └── ContactForm.tsx
│   │   ├── home/
│   │   │   ├── ContactCTA.tsx
│   │   │   ├── FeaturedProjects.tsx
│   │   │   ├── Hero.tsx
│   │   │   └── SkillsPreview.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   └── Navbar.tsx
│   │   ├── projects/
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectFilter.tsx
│   │   │   └── ProjectGrid.tsx
│   │   └── ui/
│   │       ├── Badge.tsx
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Container.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── SocialLinks.tsx
│   │       ├── ThemeProvider.tsx
│   │       └── ThemeToggle.tsx
│   ├── data/
│   │   ├── about.ts
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   ├── navigation.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── lib/
│   │   ├── constants.ts
│   │   ├── rate-limit.ts
│   │   ├── utils.ts
│   │   └── validation.ts
│   └── types/
│       └── index.ts
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

The original full-stack branch additionally contains the server-side contact API and dynamically generated branding routes.

Some backend-related utilities and dependencies are retained in the static branch for repository continuity but are not used for public server-side processing.

Generated directories such as `node_modules/`, `.next/`, and `out/` are excluded from version control.

## Application Architecture

### Routing

The application uses the Next.js App Router to organize portfolio pages, shared layouts, metadata, and dynamic project routes.

Individual project pages are generated using predefined project slugs, allowing project detail pages to be exported as static HTML during the production build.

### Component Architecture

| Directory | Responsibility |
|---|---|
| `src/app` | Application routes, layouts, and metadata |
| `src/components/layout` | Shared navigation and page structure |
| `src/components/home` | Homepage sections |
| `src/components/projects` | Project presentation, filtering, and search |
| `src/components/contact` | Contact form interactions |
| `src/components/ui` | Reusable visual and interactive components |
| `src/data` | Centralized portfolio content |
| `src/lib` | Shared configuration, validation, and utilities |
| `src/types` | Shared TypeScript type definitions |
| `public` | Static assets, branding, and resume documents |

### Centralized Data Management

Portfolio content is maintained independently from presentation components.

| File | Responsibility |
|---|---|
| `src/data/projects.ts` | Project descriptions and metadata |
| `src/data/skills.ts` | Technical skills and competencies |
| `src/data/education.ts` | Educational background |
| `src/data/experience.ts` | Professional and technical experience |
| `src/data/about.ts` | Personal and professional information |
| `src/data/navigation.ts` | Navigation configuration |
| `src/lib/constants.ts` | Global application configuration |

This organization simplifies future content updates without requiring changes to underlying page layouts.

### Application Data Flow

```text
Centralized Portfolio Data
          |
          v
Next.js Pages and Components
          |
          v
Reusable User Interface
          |
          v
Static Production Build
          |
          v
GitHub Pages Deployment
```

## Design System

The portfolio uses a centralized design system to maintain visual consistency across application pages.

### Dark Theme Color Palette

| Color | Hexadecimal | Purpose |
|---|---|---|
| Background | `#0B1120` | Primary dark background |
| Surface | `#111827` | Cards and content surfaces |
| Primary | `#2563EB` | Primary actions |
| Accent | `#38BDF8` | Highlights and icons |
| Muted | `#94A3B8` | Secondary text |
| Border | `#26354B` | Component boundaries |

The application also supports a corresponding light theme.

### Reusable Components

- Button
- Card
- Badge
- Container
- SectionHeading
- SocialLinks
- ThemeProvider
- ThemeToggle

### Design Principles

- Consistent visual hierarchy.
- Responsive layouts.
- Clear navigation.
- Readable typography.
- Reusable styling patterns.
- Accessible interaction states.
- Maintainable component architecture.
- Minimal and professional presentation.

## Getting Started

### Prerequisites

The following development environment was used to build and test the application:

- Node.js 22.14.0
- npm 10.9.2
- Git
- Python 3 for optional static preview
- A modern web browser

### Clone the Repository

```bash
git clone https://github.com/Olivia883/developer-portfolio.git
cd developer-portfolio
```

### Select the Static Deployment Branch

```bash
git switch github-pages
```

If Git does not automatically create the local tracking branch:

```bash
git switch --track origin/github-pages
```

### Install Dependencies

```bash
npm ci
```

### Start the Development Server

```bash
npm run dev
```

Open:

http://localhost:3000/developer-portfolio/

The static implementation does not require environment variables or external API credentials.

### Original Full-Stack Implementation

To access the original implementation:

```bash
git switch main
npm ci
npm run dev
```

Open:

http://localhost:3000

The full-stack implementation requires appropriate local environment variables for server-side email functionality.

Refer to `.env.example` and the main branch documentation for configuration instructions.

Never commit actual API credentials or private environment variables.

## Available Commands

| Command | Description |
|---|---|
| `npm ci` | Install dependencies from the lockfile |
| `npm run dev` | Start the development server |
| `npx --no-install next typegen` | Generate Next.js route types |
| `npm run lint` | Run ESLint validation |
| `npm run typecheck` | Run TypeScript validation |
| `npm run build` | Create a production build |
| `npm audit` | Review dependency security advisories |
| `npm outdated` | Review available dependency updates |

### Development Validation

```bash
npx --no-install next typegen
npm run lint
npm run typecheck
```

### Production Build

```bash
npm run build
```

The static deployment branch generates production files in:

```text
out/
```

The static export should be served using a static HTTP server rather than `next start`.

## Static Export Configuration

The public deployment uses Next.js static export functionality.

The primary configuration is defined in `next.config.ts`.

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  basePath: "/developer-portfolio",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

### Configuration Responsibilities

| Configuration | Purpose |
|---|---|
| `reactStrictMode` | Additional React development checks |
| `poweredByHeader` | Removes framework identification headers when applicable |
| `output: "export"` | Generates static production files |
| `basePath` | Supports GitHub Pages project hosting |
| `trailingSlash` | Supports directory-based static routing |
| `images.unoptimized` | Avoids requiring a server-side image optimizer |

### Asset Paths

Static public assets use the configured application base path.

Examples:

```text
/developer-portfolio/favicon.svg
/developer-portfolio/apple-touch-icon.png
/developer-portfolio/opengraph-image.png
/developer-portfolio/resume/resume.pdf
```

The application uses centralized configuration and an asset path utility to maintain compatibility with the GitHub Pages deployment location.

Internal Next.js navigation links are handled through the framework's routing system.

## Local Production Preview

The static production build can be tested locally without installing an additional server package.

### Build the Application

```bash
npm run build
```

### Prepare the Preview Directory

From the project root:

```bash
mkdir -p /tmp/portfolio-pages-preview
ln -s "$PWD/out" /tmp/portfolio-pages-preview/developer-portfolio
```

The symbolic link allows the local server to reproduce the GitHub Pages base path.

If the preview link already exists, confirm that it points to the correct `out/` directory before reusing it.

### Start the Preview Server

```bash
python3 -m http.server 8081 \
  --bind 127.0.0.1 \
  --directory /tmp/portfolio-pages-preview
```

Open:

http://127.0.0.1:8081/developer-portfolio/

### Stop the Preview Server

Press `Control + C` in the terminal.

### Optional Cleanup

If the temporary preview directory is no longer needed:

```bash
unlink /tmp/portfolio-pages-preview/developer-portfolio
rmdir /tmp/portfolio-pages-preview
```

These commands remove the temporary preview link and directory without deleting the actual production build.

The local preview server does not reproduce every GitHub Pages hosting behavior, including custom error handling. Final deployment behavior should be verified on the public website.

## Contact Functionality

The repository contains two different contact implementations.

### Public Static Implementation

The GitHub Pages contact form uses:

- React Hook Form.
- Zod schema validation.
- Required field validation.
- Email format validation.
- Message length validation.
- Character counting.
- Email draft generation.
- User feedback and fallback instructions.

The form prepares an email using a `mailto:` link and requests that the visitor's configured email application open a draft.

The visitor must review and send the email manually.

The public static implementation does not:

- Send email automatically.
- Store submitted messages.
- Process contact submissions through a backend server.
- Require an email API key.
- Guarantee that a visitor has a configured email application.

Email draft support and maximum message length may vary between browsers and email applications.

Visitors can also use the direct contact information provided on the Contact page.

### Original Full-Stack Implementation

The `main` branch preserves the original contact API, including:

- Server-side schema validation.
- Request size validation.
- Content type verification.
- Origin verification.
- Honeypot spam protection.
- In-memory rate limiting.
- Resend email integration.
- Structured submission responses.
- Error handling.

The full-stack implementation requires a compatible server environment and valid email service configuration.

The in-memory rate limiter operates independently within each server instance and is not a distributed rate-limiting system.

## Deployment

### Hosting Platform

The public developer portfolio is successfully hosted on GitHub Pages.

**Production URL:**

https://olivia883.github.io/developer-portfolio/

### Deployment Configuration

| Setting | Configuration |
|---|---|
| Hosting platform | GitHub Pages |
| Deployment source | GitHub Actions |
| Default repository branch | `main` |
| Deployment branch | `github-pages` |
| Deployment environment | `github-pages` |
| Application output | Static export |
| Build output directory | `out/` |
| Base path | `/developer-portfolio` |
| HTTPS | Enabled |
| Custom domain | Not configured |
| External deployment credentials | Not required |
| Server-side email processing | Not used |

### Continuous Integration and Deployment

The deployment workflow is defined in:

```text
.github/workflows/deploy.yml
```

The workflow runs automatically when changes are pushed to the `github-pages` branch.

[View Deployment Workflow](https://github.com/Olivia883/developer-portfolio/blob/github-pages/.github/workflows/deploy.yml)

### Build Job

The build job performs the following operations:

1. Checks out the repository.
2. Configures Node.js.
3. Configures GitHub Pages.
4. Installs project dependencies using `npm ci`.
5. Generates Next.js route types.
6. Runs ESLint validation.
7. Runs TypeScript validation.
8. Builds the static production application.
9. Uploads the generated production artifact.

### Deployment Job

The deployment job runs after the build job succeeds.

It publishes the generated artifact to GitHub Pages using the configured deployment environment.

### Deployment Workflow

```text
Local Development
       |
       v
Git Commit
       |
       v
Push github-pages Branch
       |
       v
GitHub Actions
       |
       v
Dependency Installation
       |
       v
ESLint and TypeScript Validation
       |
       v
Next.js Static Production Build
       |
       v
GitHub Pages Artifact
       |
       v
Production Deployment
       |
       v
Public Portfolio Website
```

### Workflow Actions

| GitHub Action | Configured Version |
|---|---|
| `actions/checkout` | v6 |
| `actions/setup-node` | v6 |
| `actions/configure-pages` | v5 |
| `actions/upload-pages-artifact` | v4 |
| `actions/deploy-pages` | v4 |

The application build uses Node.js 22.14.0.

GitHub Actions versions and their internal runtimes are maintained independently from the application's Node.js runtime.

The updated workflow versions have successfully completed automated production deployment.

### Deployment Environment

The `github-pages` deployment environment restricts deployment access to the dedicated `github-pages` branch.

This preserves the separation between the original full-stack application and the public static implementation.

The public deployment does not require Resend credentials or additional external hosting services.

### Deployment Monitoring

Workflow execution, build results, deployment results, annotations, and deployment artifacts can be reviewed through:

[GitHub Actions Workflow History](https://github.com/Olivia883/developer-portfolio/actions)

Each production update should be followed by verification of both the build and deployment jobs.

## Testing and Quality Assurance

The application has undergone development validation, production build testing, static export testing, and public browser testing.

### Development Validation

| Validation | Recorded Result |
|---|---|
| Next.js route type generation | Passed |
| ESLint | Passed |
| TypeScript validation | Passed |
| Production build | Passed |
| Static export generation | Passed |
| Local production preview | Passed |
| Git whitespace validation | Passed |

### Static Production Build

The verified static production build completed 18 of 18 generated build entries successfully.

The build includes portfolio pages, project detail pages, metadata routes, and error handling output.

### Local Browser Testing

The static production implementation completed 41 of 41 manual local browser verification checks.

Testing included:

- Page rendering.
- Navigation.
- Individual project details.
- Search and filtering.
- Theme switching.
- Resume functionality.
- Contact form validation.
- Static asset loading.
- Responsive layouts.

### Public Production Testing

The deployed GitHub Pages website completed 48 of 48 manual verification checks.

| Testing Category | Passed | Total |
|---|---:|---:|
| Main website pages | 7 | 7 |
| Individual project pages | 7 | 7 |
| Navigation and functionality | 12 | 12 |
| Resume and branding | 5 | 5 |
| Static contact form | 8 | 8 |
| Production and security | 9 | 9 |
| **Total** | **48** | **48** |

**Reported manual testing completion: 100%**

All seven individual project pages were verified, including the Agentic Data Science System project page.

### Production Deployment Verification

The initial successful production deployment completed on December 20, 2026.

#### Initial Production Deployment

| Deployment Metric | Recorded Result |
|---|---|
| Commit | `9e29fde` |
| Workflow run | #1 |
| Successful attempt | #2 |
| Build job | Successful |
| Deployment job | Successful |
| Total jobs passed | 2 of 2 |
| Build job duration | 38 seconds |
| Deployment job duration | 11 seconds |
| Total workflow duration | 1 minute, 12 seconds |
| Deployment artifact | Generated successfully |

The initial deployment required configuration corrections to the GitHub Pages deployment environment.

After the deployment branch restrictions were corrected, both the automated build and deployment jobs completed successfully.

The successful deployment produced non-blocking GitHub Actions runtime deprecation warnings. Workflow action versions were subsequently updated to improve runtime compatibility.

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

### Full-Stack Contact API Testing

The original full-stack contact implementation has undergone verification covering:

- Valid contact submissions.
- Email delivery.
- Invalid request handling.
- Origin verification.
- Request body size restrictions.
- Unsupported content types.
- Malformed request handling.
- Honeypot spam detection.
- Request rate limiting.
- Submission feedback and error handling.

These tests apply to the original server-side implementation maintained in the `main` branch.

### Testing Scope

Manual browser testing was performed using Safari.

The recorded testing results represent completed development and manual verification checks rather than automated unit test coverage, formal accessibility certification, comprehensive cross-browser compatibility testing, or an independent security audit.

Future changes should be validated independently.

## Security and Privacy

### Environment Variables

Private environment variables are excluded from version control.

The `.env.example` file serves as a configuration template and must not contain actual credentials.

The public static implementation does not require private email service credentials.

### Version Control Exclusions

Generated and private files are excluded from the repository, including:

```text
node_modules/
.next/
out/
.idea/
.env.local
```

### Public Deployment Security

The static deployment:

- Does not expose a server-side contact API.
- Does not require private email API credentials.
- Does not automatically submit contact messages.
- Uses HTTPS through GitHub Pages.
- Uses GitHub-provided deployment authentication.
- Restricts production deployment to the designated branch.
- Performs automated build and validation checks before deployment.

### Full-Stack Security

The original implementation includes request validation, spam prevention, rate limiting, and server-side credential management.

These features are preserved in the `main` branch and are not presented as active server-side functionality in the public static website.

The in-memory rate limiter is local to a server instance and may reset when that instance restarts.

### Dependency Management

Project dependencies are managed through npm and the committed package lockfile.

Dependency security checks can be performed using:

```bash
npm audit
```

Dependency updates should be reviewed and tested before production deployment.

### Privacy Considerations

Portfolio pages and the resume PDF are publicly accessible.

Only information intended for public professional presentation should be included.

The static contact form does not store submitted messages in an application database.

GitHub Pages and external services remain subject to their respective privacy policies.

## Accessibility

The application incorporates accessibility-oriented development practices, including:

- Semantic HTML.
- Structured heading hierarchy.
- Accessible navigation controls.
- Keyboard-accessible interactions.
- Visible focus indicators.
- Accessible form labels.
- Validation feedback.
- Responsive layouts.
- Theme-aware styling.
- Descriptive link text.
- Skip-to-content navigation.

Accessibility improvements are maintained as part of ongoing development.

## Performance

The public implementation uses static generation to reduce runtime server requirements.

Performance-oriented design decisions include:

- Pre-generated portfolio pages.
- Static project detail routes.
- Reusable application components.
- Framework-managed JavaScript and CSS bundling.
- Optimized navigation behavior.
- Centralized application data.
- Static branding assets.
- Minimal external service dependencies.

The static implementation does not require a continuously running application server.

Actual loading performance may vary depending on network conditions, device capabilities, browser behavior, and hosting conditions.

## Search Engine Optimization

The portfolio includes metadata and search engine configuration to support professional discoverability.

SEO-related functionality includes:

- Page-specific titles.
- Page descriptions.
- Open Graph metadata.
- Social sharing metadata.
- Static favicon.
- Apple touch icons.
- XML sitemap.
- Robots configuration.
- Descriptive page routes.
- Production website URLs.

### Public Metadata Assets

| Asset | URL |
|---|---|
| Sitemap | [sitemap.xml](https://olivia883.github.io/developer-portfolio/sitemap.xml) |
| Robots configuration | [robots.txt](https://olivia883.github.io/developer-portfolio/robots.txt) |
| Favicon | [favicon.svg](https://olivia883.github.io/developer-portfolio/favicon.svg) |
| Social preview | [opengraph-image.png](https://olivia883.github.io/developer-portfolio/opengraph-image.png) |
| Resume | [resume.pdf](https://olivia883.github.io/developer-portfolio/resume/resume.pdf) |

The sitemap includes the primary portfolio pages and individual project detail pages.

The project-level robots configuration is available within the repository's public base path. Standard crawler rules are generally retrieved from the domain-root `robots.txt`.

Search engine indexing and social preview caching are managed by external platforms and are not guaranteed by metadata configuration alone.

## Maintenance

The portfolio is designed to support incremental updates without requiring major architectural changes.

### Content Maintenance

| Content | File |
|---|---|
| Software projects | `src/data/projects.ts` |
| Technical skills | `src/data/skills.ts` |
| Education | `src/data/education.ts` |
| Professional experience | `src/data/experience.ts` |
| About information | `src/data/about.ts` |
| Navigation | `src/data/navigation.ts` |
| Contact and social links | `src/lib/constants.ts` |
| Resume | `public/resume/resume.pdf` |
| Global styling | `src/app/globals.css` |
| Documentation | `README.md` |
| Deployment workflow | `.github/workflows/deploy.yml` |

### Updating Portfolio Content

Before making changes, confirm that the working tree is clean:

```bash
git status
git switch github-pages
git pull --ff-only origin github-pages
git status
```

After updating the appropriate source files:

```bash
npx --no-install next typegen
npm run lint
npm run typecheck
npm run build
```

Review the changes:

```bash
git status
git diff
git diff --check
```

Stage only the intended files and create a descriptive commit.

For example, after updating project information:

```bash
git add src/data/projects.ts
git diff --cached --check
git commit -m "Update portfolio project information"
git push origin github-pages
```

GitHub Actions automatically builds and deploys the updated portfolio.

### Updating the Resume

Replace the existing PDF at:

```text
public/resume/resume.pdf
```

Keep the filename unchanged to preserve existing website links.

Verify the following after replacement:

- PDF viewer functionality.
- Resume download functionality.
- Direct PDF access.
- Mobile resume accessibility.
- Accuracy of professional information.
- Suitability of the document for public access.

Commit and publish the updated resume:

```bash
git add public/resume/resume.pdf
git commit -m "Update professional resume"
git push origin github-pages
```

### Maintaining Both Branches

Shared portfolio content should be kept consistent across both branches when appropriate.

The following branch-specific functionality must remain separate:

- Static export configuration.
- Contact form implementation.
- Contact API route.
- Branding generation.
- Deployment workflow.
- Production asset path configuration.
- Branch-specific documentation.

Avoid merging the static deployment branch into the original full-stack branch without reviewing all architectural differences.

Shared content changes may be applied selectively to both branches.

### Dependency Maintenance

Periodically review project dependencies:

```bash
npm outdated
npm audit
```

Dependency updates should be evaluated for compatibility before installation.

After updating dependencies, repeat linting, TypeScript validation, production builds, and browser testing.

Avoid applying forced dependency upgrades without reviewing their potential impact.

### Deployment Maintenance

Periodically review:

- GitHub Actions runtime compatibility.
- Deployment action versions.
- Successful workflow execution.
- GitHub Pages environment configuration.
- HTTPS availability.
- Public website functionality.
- Broken links.
- Outdated portfolio information.

### Recommended Maintenance Schedule

| Task | Frequency |
|---|---|
| Update projects and skills | As needed |
| Update education and experience | When information changes |
| Update resume | When professional information changes |
| Review public website links | Periodically |
| Review dependencies | Monthly or as needed |
| Review deployment workflow | When warnings or failures occur |
| Verify production website | After each deployment |
| Review repository documentation | After significant changes |

### Post-Deployment Verification

Following a production update:

1. Open GitHub Actions.
2. Verify the build job completed successfully.
3. Verify the deployment job completed successfully.
4. Open the public portfolio.
5. Verify affected pages and functionality.
6. Review unexpected browser errors.
7. Confirm the intended changes are publicly available.

## Troubleshooting

### GitHub Pages Configuration Error

If the deployment workflow cannot retrieve the Pages site configuration:

1. Open the repository settings.
2. Navigate to Pages.
3. Verify that GitHub Actions is selected as the deployment source.
4. Review the failed workflow logs.
5. Rerun the workflow after correcting the configuration.

### Deployment Branch Restriction

If the deployment environment rejects the source branch:

1. Open repository Settings.
2. Navigate to Environments.
3. Select the `github-pages` environment.
4. Review deployment branch restrictions.
5. Verify that the `github-pages` branch is permitted.

### Static Assets Not Loading

Verify that:

- The configured base path matches the repository name.
- Public asset paths include the appropriate base path.
- Required assets exist in the production output.
- The production build completed successfully.
- The latest deployment completed successfully.

### Project Page Not Found

Verify that:

- The project exists in `src/data/projects.ts`.
- The project slug is correct.
- Static route generation includes the project.
- The production build contains the corresponding route.
- The deployed URL includes the correct base path.

### Contact Form Does Not Open an Email Draft

Verify that the browser or operating system has a configured email application.

If no email application is available, use the direct email address or fallback instructions on the Contact page.

### Workflow Runtime Warnings

Review the workflow annotations to identify affected GitHub Actions.

Update action versions only after checking compatibility with the deployment workflow.

The application's Node.js version and the internal runtime used by GitHub Actions are separate configurations.

A successful deployment does not necessarily indicate that all runtime warnings have been eliminated.

### Website Does Not Reflect Recent Changes

Verify that:

- Changes were committed to the `github-pages` branch.
- The commit was successfully pushed to GitHub.
- The latest workflow completed successfully.
- The correct public website URL is being accessed.

Refresh the browser or use a private browsing window to rule out cached content.

### Incorrect Branch

Check the current branch:

```bash
git branch --show-current
git status
```

After committing or otherwise safely preserving any existing changes, switch to the public deployment branch:

```bash
git switch github-pages
```

The `main` branch preserves the original full-stack application and does not automatically deploy the public static website.

## Project Status

| Component | Status |
|---|---|
| Application development | Completed |
| Reusable design system | Implemented |
| Portfolio pages | Completed |
| Individual project pages | Completed |
| Full-stack contact implementation | Preserved |
| Static contact implementation | Operational |
| GitHub repository | Configured |
| Static export configuration | Completed |
| GitHub Actions workflow | Operational |
| GitHub Pages deployment | Successful |
| Local production verification | 41 of 41 checks passed |
| Public production verification | 48 of 48 checks passed |
| Repository documentation | Maintained |
| Future maintenance | Ongoing |

The public portfolio is operational and accessible through GitHub Pages.

Future development will focus on professional content updates, additional software engineering projects, technical improvements, dependency maintenance, and continued application quality.

## Author

**Olivia Hunter**

Software Engineering Graduate Student

### Education

**San Jose State University**

Master of Science in Software Engineering — In Progress

**Sonoma State University**

Bachelor of Science in Computer Science

### Professional Interests

- Software Engineering
- Full-Stack Development
- Artificial Intelligence
- Machine Learning
- Cybersecurity
- Web Application Development
- Software Architecture
- Cloud Computing

### Professional Links

- [Developer Portfolio](https://olivia883.github.io/developer-portfolio/)
- [GitHub](https://github.com/Olivia883)
- [LinkedIn](https://www.linkedin.com/in/olivia-hunter-13901b325/)
- [Contact](https://olivia883.github.io/developer-portfolio/contact/)

## Acknowledgments

This portfolio uses open-source technologies and development tools, including Next.js, React, TypeScript, Tailwind CSS, Lucide React, React Icons, React Hook Form, Zod, GitHub Actions, and GitHub Pages.

## License

Copyright © 2026 Olivia Hunter. All rights reserved.

The original portfolio source code, design, written content, and branding are maintained for personal and professional presentation.

Except where applicable law or platform terms provide otherwise, reproduction, redistribution, or commercial reuse of original portfolio materials requires permission.

Third-party dependencies and assets remain subject to their respective licenses.

---

Designed and developed by Olivia Hunter.

Built with Next.js, React, TypeScript, and Tailwind CSS.

Deployed through GitHub Actions and GitHub Pages.
