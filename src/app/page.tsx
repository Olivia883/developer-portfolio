import {
    ArrowRight,
    Code2,
    FileText,
    Monitor,
    Server,
    Database,
    BrainCircuit,
    ChartNoAxesCombined,
    Cloud,
    Terminal,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Card, {
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";
import ThemeToggle from "@/components/ui/ThemeToggle";

import { SITE_CONFIG } from "@/lib/constants";

const skillGroups = [
    {
        title: "Programming Languages",
        icon: Code2,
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
        title: "Frontend Development",
        icon: Monitor,
        skills: [
            "HTML5",
            "CSS3",
            "React",
            "Next.js",
            "Tailwind CSS",
        ],
    },
    {
        title: "Backend Development",
        icon: Server,
        skills: [
            "Node.js",
            "Express.js",
            "FastAPI",
            "REST APIs",
        ],
    },
    {
        title: "Database Management",
        icon: Database,
        skills: [
            "MySQL",
            "SQLite",
        ],
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        icon: BrainCircuit,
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
        title: "Data Science & Visualization",
        icon: ChartNoAxesCombined,
        skills: [
            "NumPy",
            "Pandas",
            "Matplotlib",
            "Tableau",
        ],
    },
    {
        title: "Cloud Computing & DevOps",
        icon: Cloud,
        skills: [
            "AWS",
            "Docker",
            "Jenkins",
            "CI/CD Pipelines",
        ],
    },
    {
        title: "Development Tools & Testing",
        icon: Terminal,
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

export default function HomePage() {
    return (
        <main className="min-h-screen">
            {/* Temporary header */}
            <header className="border-b border-border">
                <Container className="flex h-18 items-center justify-between">
          <span className="text-2xl font-bold text-accent">
            {SITE_CONFIG.initials}
          </span>
                    <ThemeToggle />
                </Container>
            </header>

            {/* Hero section */}
            <section className="py-20 sm:py-28">
                <Container>
                    <Badge
                        variant="outline"
                        icon={<Code2 size={14} />}
                        className="mb-8"
                    >
                        Developer Portfolio
                    </Badge>

                    <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                        {SITE_CONFIG.name}
                    </h1>

                    <h2 className="mt-5 text-xl font-medium text-accent sm:text-2xl">
                        {SITE_CONFIG.role}
                    </h2>

                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                        {SITE_CONFIG.introduction}
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <Button
                            variant="primary"
                            size="lg"
                            rightIcon={<ArrowRight size={18} />}
                            disabled
                        >
                            View My Projects
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            leftIcon={<FileText size={18} />}
                            disabled
                        >
                            View Resume
                        </Button>
                    </div>
                </Container>
            </section>

            {/* Technical skills */}
            <section
                className="border-t border-border py-16 sm:py-20"
                aria-labelledby="technical-skills"
            >
                <Container>
                    <SectionHeading
                        id="technical-skills"
                        title="Technical Skills"
                    />

                    <div className="grid gap-5 sm:grid-cols-2">
                        {skillGroups.map((group) => {
                            const Icon = group.icon;

                            return (
                                <Card
                                    key={group.title}
                                    hoverable
                                    className="h-full"
                                >
                                    <CardHeader>
                                        <Icon
                                            size={28}
                                            className="mb-3 text-accent"
                                            aria-hidden="true"
                                        />

                                        <CardTitle>
                                            {group.title}
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent>
                                        <div className="flex flex-wrap gap-2">
                                            {group.skills.map((skill) => (
                                                <Badge key={skill}>
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </Container>
            </section>

            {/* Temporary footer */}
            <footer className="border-t border-border py-6">
                <Container className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:justify-between">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.name}
          </span>

                    <span>
            Built with Next.js &amp; TypeScript
          </span>
                </Container>
            </footer>
        </main>
    );
}