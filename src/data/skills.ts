import {
    Code2,
    Monitor,
    Server,
    Database,
    BrainCircuit,
    ChartNoAxesCombined,
    Cloud,
    Terminal,
    type LucideIcon,
} from "lucide-react";

export interface SkillGroup {
    id: string;
    title: string;
    icon: LucideIcon;
    description: string;
    skills: string[];
}

export const skillGroups: SkillGroup[] = [
    {
        id: "programming-languages",
        title: "Programming Languages",
        icon: Code2,
        description: "Programming languages used for software development, scripting, and problem-solving.",
        skills: [
            "Python",
            "Java",
            "C++ (Familiar)",
            "JavaScript",
            "TypeScript",
            "SQL",
            "Bash",
        ],
    },
    {
        id: "frontend-development",
        title: "Frontend Development",
        icon: Monitor,
        description: "Building responsive, accessible, and interactive web interfaces.",
        skills: [
            "HTML5",
            "CSS3",
            "React",
            "Next.js",
            "Tailwind CSS",
        ],
    },
    {
        id: "backend-development",
        title: "Backend Development",
        icon: Server,
        description: "Developing server-side applications, backend services, and API integrations.",
        skills: [
            "Node.js",
            "Express.js",
            "FastAPI",
            "REST APIs",
        ],
    },
    {
        id: "database-management",
        title: "Database Management",
        icon: Database,
        description: "Working with relational databases, data storage, and structured queries.",
        skills: [
            "MySQL",
            "SQLite",
        ],
    },
    {
        id: "artificial-intelligence",
        title: "Artificial Intelligence & Machine Learning",
        icon: BrainCircuit,
        description: "Developing intelligent systems, AI agents, and machine learning applications.",
        skills: [
            "Generative AI",
            "Agentic AI",
            "Large Language Models (LLMs)",
            "TensorFlow",
            "PyTorch",
            "scikit-learn",
            "LangSmith",
        ],
    },
    {
        id: "data-science",
        title: "Data Science & Visualization",
        icon: ChartNoAxesCombined,
        description: "Analyzing, processing, and visualizing data to generate meaningful insights.",
        skills: [
            "NumPy",
            "Pandas",
            "Matplotlib",
            "Tableau",
        ],
    },
    {
        id: "cloud-devops",
        title: "Cloud Computing & DevOps",
        icon: Cloud,
        description: "Cloud infrastructure, containerization, and automated development workflows.",
        skills: [
            "AWS",
            "Docker",
            "Jenkins",
            "CI/CD Pipelines",
        ],
    },
    {
        id: "development-tools",
        title: "Development Tools & Testing",
        icon: Terminal,
        description: "Development environments, version control, and software testing tools.",
        skills: [
            "Git",
            "GitHub",
            "Linux",
            "pytest",
            "WebStorm",
            "PyCharm",
        ],
    },
];

export const technicalCompetencies = [
    "Full-Stack Development",
    "API Integration",
    "Database Schema Design",
    "Multi-Agent AI Systems",
    "Retrieval Evaluation",
    "Recommender Systems",
    "Explainable AI",
    "Data Preprocessing",
    "Model Training & Evaluation",
    "Data Leakage Prevention",
    "Automated Testing",
    "Software Engineering",
];

export const allSkills = [
    ...new Set(skillGroups.flatMap((group) => group.skills)),
];

export const skillStatistics = {
    categories: skillGroups.length,
    totalSkills: allSkills.length,
    competencies: technicalCompetencies.length,
};

export function getSkillGroupById(id: string): SkillGroup | undefined {
    return skillGroups.find((group) => group.id === id);
}