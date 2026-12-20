import {
    BriefcaseBusiness,
    ClipboardCheck,
    Lightbulb,
    CalendarClock,
    ShieldCheck,
    BookOpen,
    Users,
    type LucideIcon,
} from "lucide-react";

export interface ProfessionalExperience {
    id: string;
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
    responsibilities: string[];
    skills: string[];
    icon: LucideIcon;
}

export interface TechnicalExperience {
    projectSlug: string;
    description: string;
}

export interface TransferableSkill {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
}

// Professional employment history
export const professionalExperience: ProfessionalExperience[] = [
    {
        id: "sonoma-federal-credit-union",
        title: "Document Specialist",
        company: "Sonoma Federal Credit Union",
        location: "Santa Rosa, California",
        startDate: "October 2020",
        endDate: "August 2026",
        icon: BriefcaseBusiness,
        description:
            "Nearly six years of professional experience managing financial documentation, maintaining organized records, and handling sensitive information responsibly. This experience strengthened my work ethic, attention to detail, organizational abilities, and professional accountability.",
        responsibilities: [
            "Managed and maintained digital and physical records.",
            "Organized financial documents with accuracy and attention to detail.",
            "Handled confidential and sensitive information following company policies.",
            "Maintained organized and accessible documentation.",
        ],
        skills: [
            "Attention to Detail",
            "Document Management",
            "Organization",
            "Confidentiality",
            "Time Management",
            "Accountability",
            "Professionalism",
        ],
    },
];

// Academic, hackathon, and software development experience
export const technicalExperience: TechnicalExperience[] = [
    {
        projectSlug: "archetype-rec",
        description:
            "Gained hands-on experience with recommendation systems, interactive frontend development, backend API integration, explainable recommendations, and automated software testing.",
    },
    {
        projectSlug: "agentic-ai-consultant",
        description:
            "Contributed to an AI-powered consulting platform during a hackathon, focusing on information retrieval, evaluation dataset development, and systematic evaluation of AI-generated results.",
    },
    {
        projectSlug: "agentic-data-science",
        description:
            "Worked on a multi-agent AI system involving data preprocessing, machine learning workflows, model training, evaluation, and data leakage prevention.",
    },
    {
        projectSlug: "timeflow",
        description:
            "Gained full-stack development experience through employee management functionality, timesheet tracking, backend routes, database schemas, and automated pay calculations.",
    },
];

// Transferable professional and technical skills
export const transferableSkills: TransferableSkill[] = [
    {
        id: "attention-to-detail",
        title: "Attention to Detail",
        icon: ClipboardCheck,
        description:
            "Prioritizing accuracy, thoroughness, organization, and quality in both professional responsibilities and software development.",
    },
    {
        id: "problem-solving",
        title: "Problem-Solving",
        icon: Lightbulb,
        description:
            "Approaching challenges analytically and creatively, exploring different solutions, and learning from technical difficulties.",
    },
    {
        id: "organization",
        title: "Organization & Time Management",
        icon: CalendarClock,
        description:
            "Managing responsibilities, maintaining organized workflows, prioritizing tasks, and balancing academic and professional commitments.",
    },
    {
        id: "accountability",
        title: "Accountability & Dependability",
        icon: ShieldCheck,
        description:
            "Taking ownership of my work, following through on responsibilities, and maintaining high personal and professional standards.",
    },
    {
        id: "independent-learning",
        title: "Independent Learning",
        icon: BookOpen,
        description:
            "Continuously expanding my technical knowledge through academic studies, independent research, personal projects, and hands-on development.",
    },
    {
        id: "collaboration",
        title: "Collaboration",
        icon: Users,
        description:
            "Working effectively independently and as part of a team while remaining receptive to feedback and opportunities for improvement.",
    },
];