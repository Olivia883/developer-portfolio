import {
    Gamepad2,
    Monitor,
    BrainCircuit,
    BookOpen,
    ChartNoAxesCombined,
    Clock,
    Store,
    type LucideIcon,
} from "lucide-react";

import { SITE_LIMITS } from "@/lib/constants";

export type PortfolioProjectCategory =
    | "Full-Stack"
    | "Frontend"
    | "Backend"
    | "Artificial Intelligence"
    | "Machine Learning"
    | "Cybersecurity"
    | "Mobile Development"
    | "Web Development"
    | "Software Engineering";

export type PortfolioProjectStatus =
    | "Completed"
    | "In Progress"
    | "Prototype"
    | "Archived";

export interface PortfolioProject {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    longDescription: string;
    category: PortfolioProjectCategory;
    categories: PortfolioProjectCategory[];
    technologies: string[];
    features: string[];
    highlights: string[];
    icon: LucideIcon;
    featured: boolean;
    status?: PortfolioProjectStatus;
    image?: string;
    githubUrl?: string;
    demoUrl?: string;
}

export const projects: PortfolioProject[] = [
    {
        id: "archetype-rec",
        slug: "archetype-rec",
        title: "ArchetypeRec",
        subtitle: "Personalized Game Recommendation System",
        description:
            "An interactive recommendation system that helps users discover games based on their preferences and interests.",
        longDescription:
            "ArchetypeRec provides personalized game recommendations through interactive preference controls, recommendation explanations, and backend API integration. The project combines user-centered interface design with recommendation system functionality and automated testing.",
        category: "Machine Learning",
        categories: [
            "Machine Learning",
            "Full-Stack",
            "Software Engineering",
        ],
        technologies: [
            "Recommendation Systems",
            "REST APIs",
            "Automated Testing",
        ],
        features: [
            "Personalized game recommendations",
            "Interactive preference sliders",
            "Recommendation explanations",
            "Backend API integration",
            "Responsive user interface",
        ],
        highlights: [
            "Developed interactive frontend functionality",
            "Integrated backend recommendation APIs",
            "27 automated tests passing",
        ],
        icon: Gamepad2,
        featured: true,
    },
    {
        id: "innovision-software",
        slug: "innovision-software",
        title: "InnoVision Software",
        subtitle: "Software Development Company Website",
        description:
            "A professional mock technology company website showcasing software development, AI, cybersecurity, and mobile application services.",
        longDescription:
            "InnoVision Software is a mock software development company website designed to explore professional technology branding, responsive web design, service presentation, and reusable interface components. The project represents a conceptual technology company rather than an operating business.",
        category: "Web Development",
        categories: [
            "Web Development",
            "Frontend",
        ],
        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
        ],
        features: [
            "Responsive website design",
            "Technology service pages",
            "Dropdown navigation",
            "Resource and article interfaces",
            "Customer dashboard concepts",
            "Enterprise dashboard concepts",
        ],
        highlights: [
            "Professional technology company branding",
            "Reusable interface design patterns",
            "Multi-page website architecture",
        ],
        icon: Monitor,
        featured: true,
    },
    {
        id: "agentic-ai-consultant",
        slug: "agentic-ai-consultant",
        title: "Agentic AI Management Consultant Platform",
        subtitle: "AI-Powered Consulting Platform",
        description:
            "A hackathon project focused on multi-domain AI consulting, information retrieval, and systematic evaluation of AI responses.",
        longDescription:
            "The Agentic AI Management Consultant Platform explores the use of AI agents for management consulting across multiple domains. My contributions focused on developing a gold-standard evaluation dataset and evaluating retrieval performance using Python-based metrics.",
        category: "Artificial Intelligence",
        categories: [
            "Artificial Intelligence",
            "Machine Learning",
            "Software Engineering",
        ],
        technologies: [
            "Python",
            "Agentic AI",
            "Large Language Models",
            "Retrieval Evaluation",
        ],
        features: [
            "Multi-domain AI consulting",
            "AI-assisted information retrieval",
            "Gold-standard evaluation dataset",
            "Retrieval performance analysis",
        ],
        highlights: [
            "Created a 46-question gold evaluation dataset",
            "Achieved 94.3% Hit@5 across 53 evaluation cases",
            "Achieved 0.814 Mean Reciprocal Rank",
        ],
        icon: BrainCircuit,
        featured: true,
    },
    {
        id: "study-buddy",
        slug: "study-buddy",
        title: "Study Buddy",
        subtitle: "AI-Powered Learning Platform",
        description:
            "A computer science learning platform designed to provide AI-assisted tutoring, coding practice, personalized hints, and educational resources.",
        longDescription:
            "Study Buddy is a personal software development project designed to support computer science students across multiple academic levels. Its planned learning experience emphasizes step-by-step explanations, unlimited practice attempts, personalized hints, and analysis of recurring programming mistakes.",
        category: "Artificial Intelligence",
        categories: [
            "Artificial Intelligence",
            "Full-Stack",
            "Web Development",
        ],
        technologies: [
            "Python",
            "FastAPI",
            "HTML5",
            "CSS3",
            "JavaScript",
        ],
        features: [
            "AI-assisted tutoring",
            "Computer science course content",
            "Interactive coding exercises",
            "Personalized hints and feedback",
            "Learning progress tracking",
        ],
        highlights: [
            "Designed for multiple academic levels",
            "Emphasizes learning through repeated practice",
            "Designed to analyze programming attempts",
        ],
        icon: BookOpen,
        featured: false,
    },
    {
        id: "agentic-data-science",
        slug: "agentic-data-science",
        title: "Agentic Data Science System",
        subtitle: "Multi-Agent Machine Learning Workflow",
        description:
            "A multi-agent AI system designed to automate data analysis, preprocessing, model training, and evaluation.",
        longDescription:
            "The Agentic Data Science System explores automated machine learning workflows through specialized AI agents. The system includes validation checks intended to prevent data leakage and improve the reliability of model evaluation.",
        category: "Artificial Intelligence",
        categories: [
            "Artificial Intelligence",
            "Machine Learning",
            "Software Engineering",
        ],
        technologies: [
            "Python",
            "Agentic AI",
            "Machine Learning",
            "Data Preprocessing",
        ],
        features: [
            "Multi-agent architecture",
            "Automated data analysis",
            "Data preprocessing",
            "Model training and evaluation",
            "Data leakage prevention",
        ],
        highlights: [
            "Developed a multi-agent data science workflow",
            "Implemented validation checks",
            "Focused on reliable model evaluation",
        ],
        icon: ChartNoAxesCombined,
        featured: false,
    },
    {
        id: "timeflow",
        slug: "timeflow",
        title: "TimeFlow",
        subtitle: "Employee Time Tracking Application",
        description:
            "A full-stack employee management application supporting timesheets, paid time off, and automated pay calculations.",
        longDescription:
            "TimeFlow is an employee time tracking application that combines a management dashboard with backend routes and database schemas. The application supports employee search, timesheet management, paid time off tracking, and automated pay calculations.",
        category: "Full-Stack",
        categories: [
            "Full-Stack",
            "Web Development",
            "Software Engineering",
        ],
        technologies: [
            "Full-Stack Development",
            "REST APIs",
            "Relational Databases",
        ],
        features: [
            "Employee management dashboard",
            "Employee search",
            "Timesheet management",
            "Paid time off tracking",
            "Automated pay calculations",
        ],
        highlights: [
            "Developed full-stack dashboard functionality",
            "Implemented backend routes",
            "Worked with database schemas",
        ],
        icon: Clock,
        featured: false,
    },
    {
        id: "kirbys-barkery",
        slug: "kirbys-barkery",
        title: "Kirby's Barkery",
        subtitle: "Interactive Bakery Website",
        description:
            "A responsive mock bakery website featuring interactive menus and a customizable birthday pupcake builder.",
        longDescription:
            "Kirby's Barkery is a personal frontend development project exploring interactive product customization, responsive layouts, and dynamic visual previews. The website includes a bakery menu and a customizable birthday pupcake experience.",
        category: "Frontend",
        categories: [
            "Frontend",
            "Web Development",
        ],
        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
        ],
        features: [
            "Interactive bakery menu",
            "Product carousel",
            "Customizable pupcake builder",
            "Flavor and frosting selection",
            "Dynamic product preview",
        ],
        highlights: [
            "Interactive product customization interface",
            "Dynamic visual feedback",
            "Responsive frontend design",
        ],
        icon: Store,
        featured: false,
    },
];

export const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, SITE_LIMITS.featuredProjects);

export const projectCategories = [
    "All",
    ...new Set(
        projects.flatMap((project) => project.categories),
    ),
];

export const projectTechnologies = [
    ...new Set(
        projects.flatMap((project) => project.technologies),
    ),
].sort();

export const projectStatistics = {
    totalProjects: projects.length,
    featuredProjects: featuredProjects.length,
    categories: projectCategories.length - 1,
    technologies: projectTechnologies.length,
};

export function getProjectBySlug(
    slug: string,
): PortfolioProject | undefined {
    return projects.find((project) => project.slug === slug);
}

export function getProjectById(
    id: string,
): PortfolioProject | undefined {
    return projects.find((project) => project.id === id);
}

export function getProjectsByCategory(
    category: string,
): PortfolioProject[] {
    if (category === "All") {
        return projects;
    }

    return projects.filter((project) =>
        project.categories.some(
            (item) => item === category,
        ),
    );
}

export function getRelatedProjects(
    slug: string,
    limit = 3,
): PortfolioProject[] {
    const currentProject = getProjectBySlug(slug);

    if (!currentProject) {
        return [];
    }

    return projects
        .filter(
            (project) =>
                project.slug !== slug &&
                project.categories.some((category) =>
                    currentProject.categories.includes(category),
                ),
        )
        .slice(0, limit);
}

export function searchProjects(
    query: string,
): PortfolioProject[] {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
        return projects;
    }

    return projects.filter((project) => {
        const searchableContent = [
            project.title,
            project.subtitle,
            project.description,
            project.longDescription,
            ...project.categories,
            ...project.technologies,
            ...project.features,
        ]
            .join(" ")
            .toLowerCase();

        return searchableContent.includes(normalizedQuery);
    });
}