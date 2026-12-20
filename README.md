# Developer Portfolio

Personal software engineering portfolio developed by Olivia Hunter, showcasing software engineering projects, technical skills, education, professional experience, and technical interests.

Built with Next.js, React, TypeScript, and Tailwind CSS, the portfolio provides a responsive, accessible, and maintainable platform for presenting academic and independent software development projects.

## Overview

The portfolio highlights my background in computer science and software engineering, with interests in full-stack development, artificial intelligence, machine learning, cybersecurity, and modern software technologies.

The application combines a reusable frontend architecture, centralized project data, interactive functionality, search engine optimization, and professional contact features.

The repository maintains both a full-stack implementation and a static implementation optimized for GitHub Pages deployment.

## Website

**Planned Public Website:**
https://olivia883.github.io/developer-portfolio/

Public deployment is pending. The static implementation has successfully completed local production build verification and browser testing.

## Features

### User Interface

- Responsive desktop, tablet, and mobile layouts
- Light and dark theme support
- Reusable UI components and centralized design system
- Responsive navigation and mobile menu
- Active navigation highlighting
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
- GitHub and LinkedIn integration

### Static Contact System

- React Hook Form integration
- Client-side Zod validation
- Input validation and character limits
- Message character counter
- Prepopulated email drafts
- Email application integration using mailto links
- Contact feedback and fallback instructions
- Direct email contact option

The static contact form prepares an email draft in the visitor's configured email application. Visitors can review and send their messages directly through their email application.

Messages are not automatically transmitted by the website.

### Full-Stack Contact System

The original full-stack implementation is preserved on the `main` branch and includes:

- React Hook Form integration
- Client-side and server-side Zod validation
- Next.js contact API route
- Resend email integration
- Honeypot spam protection
- Request size restrictions
- Content type verification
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
- GitHub Pages-compatible asset paths
- Centralized website configuration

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
| Backend (main branch) | Next.js Route Handlers |
| Email Service (main branch) | Resend |
| Static Contact System | Mailto integration |
| Development Tools | WebStorm, ESLint, npm |
| Version Control | Git, GitHub |
| Static Hosting | GitHub Pages |
| Deployment Automation | GitHub Actions (planned) |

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

The project gallery supports keyword searching and category-based filtering, allowing visitors to explore projects according to their technical interests.

## Repository Architecture

The repository maintains two separate implementations to preserve the original full-stack application while supporting static website hosting.

| Branch | Purpose |
|---|---|
| `main` | Original full-stack application with server-side contact API and Resend integration |
| `github-pages` | Static portfolio implementation optimized for GitHub Pages hosting |

### Full-Stack Implementation

The `main` branch preserves the original application architecture, including:

- Next.js frontend and server-side functionality
- Server-side contact API
- Resend email integration
- Environment-based configuration
- Server-side validation and security safeguards
- Programmatically generated branding images
- Production server support

### Static Implementation

The `github-pages` branch provides:

- Static HTML generation
- Pre-rendered portfolio and project pages
- Interactive client-side functionality
- Static branding assets
- Repository-specific base path configuration
- Email draft-based contact functionality
- Static sitemap and crawler configuration
- GitHub Pages deployment compatibility

The static implementation does not require a running Next.js production server, backend infrastructure, or email service credentials.

Both implementations preserve the portfolio's visual design, content, navigation, responsive layouts, and core interactive functionality.

## Project Structure

The following structure represents the `github-pages` branch.

```text
developer-portfolio/
├── public/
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
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

Generated build directories, installed dependencies, private environment files, and local IDE configuration are excluded from version control.

## Application Architecture

The application follows a modular architecture using the Next.js App Router.

- **App:** Application routes, page layouts, metadata, and static page generation.
- **Components:** Reusable interface, navigation, project, and contact components.
- **Data:** Centralized portfolio, education, project, experience, navigation, and skills data.
- **Lib:** Shared utilities, configuration, validation, and preserved rate-limiting utilities.
- **Types:** Shared TypeScript type definitions.
- **Public:** Static branding assets and resume documents.

Server and client components are used according to their responsibilities to support maintainability, performance, and interactive functionality.

Server components are rendered during the static build process, while client components provide interactive functionality directly in the browser.

### Design System

The portfolio uses a centralized design system built with Tailwind CSS and reusable React components.

The design system includes:

- Consistent typography and spacing
- Responsive layout containers
- Reusable buttons, cards, and badges
- Centralized color and theme configuration
- Light and dark appearance modes
- Consistent interaction and focus states
- Reusable section headings
- Responsive navigation components

### Data Management

Portfolio content is maintained through centralized TypeScript data modules.

This approach separates application content from presentation components and simplifies updates to:

- Projects and project categories
- Technical skills and competencies
- Education
- Professional experience
- Personal information
- Navigation
- Website configuration

## Getting Started

### Prerequisites

The project has been developed and tested using:

- Node.js 22.14.0
- npm 10.9.2
- Git
- Python 3.11 for local static website previews

### Clone the Repository

Once the static branch has been published to GitHub, clone the repository:

```bash
git clone https://github.com/Olivia883/developer-portfolio.git
cd developer-portfolio
git switch github-pages
```

To access the original full-stack implementation:

```bash
git switch main
```

### Installation

From the project root, install dependencies:

```bash
npm ci
```

### Environment Variables

The static implementation does not require environment variables or external email service credentials.

The original full-stack implementation on the `main` branch supports the following environment variables:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Base URL used for website metadata and SEO |
| `RESEND_API_KEY` | Private Resend API credential |
| `CONTACT_EMAIL` | Recipient address for contact form submissions |
| `CONTACT_FROM_EMAIL` | Authorized sender address used by Resend |

The full-stack environment configuration is documented on the `main` branch.

A valid Resend API key and authorized sender configuration are required only when using the original server-side email integration.

Never commit actual credentials or the `.env.local` file to version control.

### Development Server

Start the development server:

```bash
npm run dev
```

Open the following address in a web browser:

http://localhost:3000/developer-portfolio/

## Available Commands

| Command | Description |
|---|---|
| `npm ci` | Install dependencies from the lock file |
| `npm run dev` | Start the development server |
| `npx --no-install next typegen` | Generate Next.js route types |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript validation |
| `npm run build` | Generate an optimized static production build |
| `npm audit` | Check dependencies for known vulnerabilities |

The `npm run start` command is intended for the original full-stack implementation and is not used to serve the static export.

## Static Export Configuration

The static implementation uses the following Next.js configuration:

- Static export enabled
- Repository base path configured as `/developer-portfolio`
- Trailing slash support
- Unoptimized image handling for static hosting
- React Strict Mode enabled
- Powered-by response header disabled

The production website is generated into the `out/` directory.

### Public Asset Configuration

Public assets use repository-compatible paths to ensure correct resource loading on GitHub Pages.

| Asset | Public Path |
|---|---|
| Browser favicon | `/developer-portfolio/favicon.svg` |
| Apple touch icon | `/developer-portfolio/apple-touch-icon.png` |
| Open Graph image | `/developer-portfolio/opengraph-image.png` |
| Resume PDF | `/developer-portfolio/resume/resume.pdf` |
| XML sitemap | `/developer-portfolio/sitemap.xml` |
| Robots configuration | `/developer-portfolio/robots.txt` |

Static branding images replace the original generated image routes on the `github-pages` branch.

## Production Build

Run the complete verification process:

```bash
npx --no-install next typegen
npm run lint
npm run typecheck
npm run build
```

The production build includes:

- Seven primary portfolio pages
- Seven individual project detail pages
- Custom 404 page
- Static JavaScript and CSS assets
- Static branding images
- PDF resume
- XML sitemap
- Robots configuration

All production output is generated into the `out/` directory.

### Local Static Preview

The exported website can be tested using Python's built-in HTTP server.

From the project root, run:

```bash
mkdir -p /tmp/portfolio-pages-preview
ln -s "$PWD/out" /tmp/portfolio-pages-preview/developer-portfolio
python3 -m http.server 8081 --bind 127.0.0.1 --directory /tmp/portfolio-pages-preview
```

The symbolic link only needs to be created once. If it already exists and points to the current project's output directory, skip the `ln -s` command.

Open:

http://127.0.0.1:8081/developer-portfolio/

This reproduces the repository-specific URL structure used by GitHub Pages.

Press Control+C to stop the preview server.

To remove the temporary preview directory:

```bash
unlink /tmp/portfolio-pages-preview/developer-portfolio
rmdir /tmp/portfolio-pages-preview
```

These commands remove the temporary preview link and directory without deleting the generated production build.

The local preview server does not reproduce every GitHub Pages hosting behavior. Final production verification is performed after public deployment.

## Testing and Quality Assurance

The static implementation has undergone local verification covering:

### Build and Code Quality

- Next.js route type generation
- Production build reproducibility
- TypeScript type checking
- ESLint validation
- Static page generation
- Static asset generation

### User Interface and Functionality

- Responsive website layouts
- Light and dark themes
- Desktop and mobile navigation
- Active navigation highlighting
- Project searching and filtering
- Individual project detail pages
- Resume viewing and downloading
- External professional links
- Contact form validation
- Email draft functionality
- Contact feedback and fallback instructions

### SEO and Static Hosting

- SEO metadata generation
- XML sitemap generation
- Robots configuration
- SVG favicon compatibility
- Apple touch icon compatibility
- Open Graph and Twitter image configuration
- Repository-specific asset paths
- Static resource loading

### Local Verification Results

| Verification | Result |
|---|---|
| Next.js Route Type Generation | Passed |
| ESLint | Passed |
| TypeScript | Passed |
| Production Build | Passed |
| Static Generation | 18/18 build entries |
| Safari Testing Checklist | 41/41 completed |
| Branding Asset Verification | Passed |
| Static Resource Loading | Passed |
| Original Full-Stack Branch Preservation | Verified |
| Public Deployment | Pending |

Browser verification has been performed using Safari.

The original full-stack implementation has also undergone contact API, email delivery, request validation, rate-limiting, and dependency security verification.

## Security Considerations

### Static Implementation

The static website does not contain an active server-side contact API or require private email service credentials.

Contact form information is validated in the browser and transferred to the visitor's configured email application through a mailto link.

The visitor remains responsible for reviewing and sending the prepared email.

Client-side validation improves usability but is not a substitute for server-side security.

### Full-Stack Implementation

The original contact API on the `main` branch implements multiple safeguards, including:

- Server-side input validation
- Request body size restrictions
- Content type verification
- Origin verification
- Honeypot spam detection
- In-memory request rate limiting
- Server-side email credential management

The in-memory rate limiter operates independently within each server instance. Its state may reset when an instance restarts and is not shared across distributed deployment instances.

Additional infrastructure-level protection may be appropriate for production deployments.

### Version Control

Private environment files and generated build directories are excluded from version control.

- `.env.local`
- `.next/`
- `out/`
- `node_modules/`
- `.idea/`

Environment variables containing private credentials must remain outside version control.

The `.env.example` file provides configuration guidance without containing actual private credentials.

## Deployment

The static implementation is prepared for deployment through GitHub Pages using GitHub Actions.

The original full-stack application remains preserved on the `main` branch.

### Planned Deployment Workflow

1. Check out the `github-pages` branch.
2. Configure the Node.js build environment.
3. Install dependencies using `npm ci`.
4. Generate Next.js route types.
5. Run ESLint and TypeScript verification.
6. Generate the static production build.
7. Upload the `out/` directory as a GitHub Pages artifact.
8. Deploy the artifact to GitHub Pages.
9. Verify public routes, metadata, branding, and interactive functionality.

### Deployment Configuration

| Setting | Value |
|---|---|
| Hosting Platform | GitHub Pages |
| Deployment Source | GitHub Actions |
| Source Branch | `github-pages` |
| Node.js Version | 22.14.0 |
| Installation Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `out/` |
| Base Path | `/developer-portfolio` |
| Server Infrastructure | Not required |
| Email Service Credentials | Not required |

### Deployment Status

| Milestone | Status |
|---|---|
| GitHub Repository Setup | Complete |
| Static Export Configuration | Complete |
| Local Production Build | Complete |
| Local Browser Testing | Complete |
| GitHub Actions Workflow | Pending |
| GitHub Pages Deployment | Pending |
| Public Website Verification | Pending |

### Public Website

https://olivia883.github.io/developer-portfolio/

## Maintenance

Portfolio content and technical information can be updated through the centralized data modules and reusable application components.

Recommended maintenance practices include:

- Keep project descriptions and technical skills current.
- Update the resume when professional or academic information changes.
- Maintain consistent visual design and accessibility.
- Review dependency security and compatibility.
- Run linting, type checking, and production builds before deployment.
- Verify navigation, metadata, and public assets after significant updates.
- Preserve private credentials outside version control.
- Maintain compatibility between the static and full-stack implementations when applying shared changes.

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
- Modern Software Technologies

### Professional Links

- [GitHub](https://github.com/Olivia883)
- [LinkedIn](https://www.linkedin.com/in/olivia-hunter-13901b325/)

## Copyright

Copyright © 2026 Olivia Hunter.

All rights reserved.