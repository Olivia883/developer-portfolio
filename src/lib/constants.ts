export const SITE_CONFIG = {
    name: "Olivia Hunter",
    initials: "OH",
    title: "Olivia Hunter | Portfolio",
    role: "Software Engineering Graduate Student",

    description:
        "Personal software engineering portfolio of Olivia Hunter, showcasing projects, technical skills, education, and experience.",

    introduction:
        "Passionate about software engineering, full-stack development, artificial intelligence, and cybersecurity. Explore my projects and technical interests.",

    url:
        process.env.NEXT_PUBLIC_SITE_URL ||
        "http://localhost:3000",

    locale: "en_US",
    language: "en",

    education: [
        {
            university: "Sonoma State University",
            degree: "Computer Science",
            level: "Bachelor Of Science",
            status: "Completed",
            current: false,
        },
        {
            university: "San Jose State University",
            degree: "Software Engineering",
            level: "Master Of Science",
            status: "In Progress",
            current: true,
        },
    ],

    links: {
        github: "https://github.com/Olivia883",
        linkedin: "https://www.linkedin.com/in/olivia-hunter-13901b325/",
        email: "olhunter03@gmail.com",
        resume: "/resume/Resume.pdf",
    },

    keywords: [
        "Olivia Hunter",
        "Software Engineering / Development",
        "Full-Stack Development",
        "Artificial Intelligence",
        "Web Development",
        "Developer Portfolio",
        "React",
    ],
} as const;

export const SITE_LIMITS = {
    featuredProjects: 3,
    projectsPerPage: 9,
    contactNameMaxLength: 100,
    contactEmailMaxLength: 254,
    contactSubjectMaxLength: 150,
    contactMessageMinLength: 10,
    contactMessageMaxLength: 3000,
} as const;

export const THEME_CONFIG = {
    defaultTheme: "dark",
    enableSystem: true,
    storageKey: "developer-portfolio-theme",
} as const;

export const ROUTES = {
    home: "/",
    about: "/about",
    projects: "/projects",
    skills: "/skills",
    experience: "/experience",
    resume: "/resume",
    contact: "/contact",
} as const;

export const PROJECT_CATEGORIES = [
    "All",
    "Full-Stack",
    "Frontend",
    "Backend",
    "Artificial Intelligence",
    "Machine Learning",
    "Mobile Development",
    "Web Development",
    "Software Engineering",
] as const;

export const BLOG_CATEGORIES = [
    "All",
    "Software Engineering",
    "Web Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Programming",
    "Development Tools",
] as const;