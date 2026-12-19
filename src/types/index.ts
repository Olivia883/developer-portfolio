/* ========================================
   NAVIGATION
======================================== */
export interface NavigationItem {
    label: string;
    href: string;
    external?: boolean;
    description?: string;
}

export interface SocialLink {
    label: string;
    href: string;
    icon: "github" | "linkedin" | "mail";
}

/* ========================================
   PROJECTS
======================================== */
export type ProjectCategory =
    | "Full-Stack"
    | "Frontend"
    | "Backend"
    | "Artificial Intelligence"
    | "Machine Learning"
    | "Cybersecurity"
    | "Mobile Development"
    | "Web Development"
    | "Software Engineering";

export type ProjectStatus =
    | "Completed"
    | "In Development"
    | "Planned"
    | "Archived";

export interface ProjectLink {
    label: string;
    url: string;
}

export interface Project {
    id: string;
    slug: string;
    title: string;
    subtitle?: string;
    description: string;
    longDescription?: string;

    category: ProjectCategory;
    categories?: ProjectCategory[];
    status: ProjectStatus;

    technologies: string[];
    features: string[];

    image?: string;
    imageAlt?: string;
    screenshots?: string[];

    githubUrl?: string;
    liveUrl?: string;
    links?: ProjectLink[];

    role?: string;
    teamSize?: number;
    startDate?: string;
    endDate?: string;

    challenges?: string[];
    solutions?: string[];
    outcomes?: string[];
    contributions?: string[];

    featured: boolean;
}

/* ========================================
   TECHNICAL SKILLS
======================================== */
export type SkillCategory =
    | "Programming Languages"
    | "Frameworks & Libraries"
    | "Databases & Backend"
    | "Development Tools"
    | "Artificial Intelligence & ML"
    | "Cloud & DevOps"
    | "Cybersecurity";

export interface Skill {
    id: string;
    name: string;
    category: SkillCategory;
    description?: string;
    icon?: string;
    featured?: boolean;
}

export interface SkillGroup {
    id: string;
    title: SkillCategory;
    description?: string;
    skills: Skill[];
}

/* ========================================
   PROFESSIONAL EXPERIENCE
======================================== */
export type EmploymentType =
    | "Full-Time"
    | "Internship"
    | "Hybrid"
    | "Remote";

export interface Experience {
    id: string;
    company: string;
    position: string;
    location?: string;
    employmentType?: EmploymentType;

    startDate: string;
    endDate?: string;
    current: boolean;

    description: string;
    responsibilities: string[];
    achievements?: string[];
    technologies?: string[];

    companyUrl?: string;
}

/* ========================================
   EDUCATION
======================================== */
export interface Education {
    id: string;
    institution: string;
    degree: string;
    fieldOfStudy: string;
    location?: string;

    startDate?: string;
    endDate?: string;
    expectedGraduation?: string;
    current: boolean;

    description?: string;
    coursework?: string[];
    achievements?: string[];
    institutionUrl?: string;
}

/* ========================================
   TECHNICAL BLOG
======================================== */
export type BlogCategory =
    | "Software Engineering"
    | "Web Development"
    | "Artificial Intelligence"
    | "Machine Learning"
    | "Programming"
    | "Development Tools";

export interface BlogFrontmatter {
    title: string;
    description: string;
    date: string;
    updatedDate?: string;

    author: string;
    category: BlogCategory;
    tags: string[];

    image?: string;
    imageAlt?: string;
    featured?: boolean;
    published: boolean;
}

export interface BlogPost extends BlogFrontmatter {
    slug: string;
    readingTime: string;
}

export interface BlogPostContent extends BlogPost {
    content: string;
}

export interface TableOfContentsItem {
    id: string;
    title: string;
    level: number;
}

/* ========================================
   CONTACT FORM
======================================== */
export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export interface ContactResponse {
    success: boolean;
    message: string;
    errors?: Partial<
        Record<keyof ContactFormData, string[]>
    >;
}

/* ========================================
   SHARED UI TYPES
======================================== */
export type ComponentSize =
    | "sm"
    | "md"
    | "lg";

export type ButtonVariant =
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger";

export type BadgeVariant =
    | "default"
    | "primary"
    | "outline"
    | "success"
    | "warning"
    | "error";

export type ContainerSize =
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "full";

export type ThemeMode =
    | "light"
    | "dark"
    | "system";