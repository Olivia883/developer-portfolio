/* ========================================
   WEBSITE CONFIGURATION
======================================== */
export const BASE_PATH = "/developer-portfolio";

export function assetPath(path: string): string {
    return `${BASE_PATH}/${path.replace(/^\/+/, "")}`;
}

export const SITE_CONFIG = {
    name: "Olivia Hunter",
    initials: "OH",
    title: "Olivia Hunter | Portfolio",
    role: "Software Engineering Graduate Student",

    description:
        "Personal software engineering portfolio of Olivia Hunter, showcasing projects, technical skills, education, and experience.",

    introduction:
        "Passionate about software engineering, full-stack development, artificial intelligence, and cybersecurity. Explore my projects and technical interests.",

    url: "https://olivia883.github.io/developer-portfolio",

    locale: "en_US",
    language: "en",

    education: [
        {
            university: "Sonoma State University",
            degree: "Computer Science",
            level: "Bachelor of Science",
            status: "Completed",
            current: false,
        },
        {
            university: "San Jose State University",
            degree: "Software Engineering",
            level: "Master of Science",
            status: "In Progress",
            current: true,
        },
    ],

    links: {
        github: "https://github.com/Olivia883",
        linkedin: "https://www.linkedin.com/in/olivia-hunter-13901b325/",
        email: "olhunter03@gmail.com",
        resume: assetPath("/resume/resume.pdf"),
    },

    keywords: [
        "Olivia Hunter",
        "Software Engineering",
        "Software Development",
        "Full-Stack Development",
        "Artificial Intelligence",
        "Machine Learning",
        "Cybersecurity",
        "Web Development",
        "Developer Portfolio",
        "Next.js",
        "TypeScript",
        "React",
    ],
} as const;

/* ========================================
   WEBSITE LIMITS
======================================== */
export const SITE_LIMITS = {
    featuredProjects: 3,
    projectsPerPage: 9,
    contactNameMaxLength: 100,
    contactEmailMaxLength: 254,
    contactSubjectMaxLength: 150,
    contactMessageMinLength: 10,
    contactMessageMaxLength: 3000,
} as const;

/* ========================================
   THEME CONFIGURATION
======================================== */
export const THEME_CONFIG = {
    defaultTheme: "dark",
    enableSystem: true,
    storageKey: "developer-portfolio-theme",
} as const;

/* ========================================
   WEBSITE ROUTES
======================================== */
export const ROUTES = {
    home: "/",
    about: "/about",
    projects: "/projects",
    skills: "/skills",
    experience: "/experience",
    resume: "/resume",
    contact: "/contact",
} as const;

/* ========================================
   PROJECT CATEGORIES
======================================== */
export const PROJECT_CATEGORIES = [
    "All",
    "Full-Stack",
    "Frontend",
    "Backend",
    "Artificial Intelligence",
    "Machine Learning",
    "Cybersecurity",
    "Mobile Development",
    "Web Development",
    "Software Engineering",
] as const;