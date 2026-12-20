export interface EducationEntry {
    id: string;
    university: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    status: "In Progress" | "Completed";
    description: string;
}

export const education: EducationEntry[] = [
    {
        id: "sjsu",
        university: "San Jose State University",
        degree: "Master of Science in Software Engineering",
        field: "Software Engineering",
        startDate: "August 2026",
        endDate: "May 2028 (Expected)",
        status: "In Progress",
        description:
            "Graduate studies focused on advancing software engineering knowledge, software development practices, and modern computing technologies.",
    },
    {
        id: "ssu",
        university: "Sonoma State University",
        degree: "Bachelor of Science in Computer Science",
        field: "Computer Science",
        startDate: "August 2022",
        endDate: "May 2026",
        status: "Completed",
        description:
            "Undergraduate studies in computer science, programming, algorithms, software development, and computing fundamentals.",
    },
];