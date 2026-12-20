import type { Metadata } from "next";
import {
    ArrowRight,
    FileText,
    CheckCircle2,
} from "lucide-react";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import {
    skillGroups,
    technicalCompetencies,
} from "@/data/skills";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Technical Skills",
    description:
        "Explore Olivia Hunter's programming languages, software engineering skills, frameworks, technologies, and technical competencies.",
};

export default function SkillsPage() {
    return (
        <div className="py-16 sm:py-20">
            <Container>
                <SectionHeading
                    title="Technical Skills"
                    description="Programming languages, technologies, frameworks, and tools I use throughout my software engineering projects."
                    level={1}
                />

                {/* Technical skill categories */}
                <div className="mt-10 grid gap-5 sm:grid-cols-2">
                    {skillGroups.map((group) => {
                        const Icon = group.icon;

                        return (
                            <Card
                                key={group.id}
                                hoverable
                                className="h-full"
                            >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-accent">
                                    <Icon
                                        size={26}
                                        aria-hidden="true"
                                    />
                                </div>

                                <h2 className="text-xl font-semibold text-foreground">
                                    {group.title}
                                </h2>

                                <p className="mt-3 text-sm leading-relaxed text-muted">
                                    {group.description}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {group.skills.map((skill) => (
                                        <Badge key={skill}>
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </Card>
                        );
                    })}
                </div>

                {/* Technical competencies */}
                <section
                    className="mt-16"
                    aria-labelledby="technical-competencies">
                    <SectionHeading
                        id="technical-competencies"
                        title="Technical Competencies"
                        description="Technical concepts and development practices applied throughout my academic and personal projects."
                    />

                    <Card padding="lg">
                        <ul className="grid gap-4 sm:grid-cols-2">
                            {technicalCompetencies.map((competency) => (
                                <li
                                    key={competency}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="mt-0.5 shrink-0 text-accent"
                                        aria-hidden="true"
                                    />

                                    <span className="text-sm leading-relaxed text-muted">
                                        {competency}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Card>
                </section>

                {/* Navigation */}
                <div className="mt-12 flex flex-wrap justify-center gap-3">
                    <Button
                        href={ROUTES.projects}
                        variant="primary"
                        rightIcon={<ArrowRight size={18} />}
                    >
                        View My Projects
                    </Button>

                    <Button
                        href={ROUTES.resume}
                        variant="outline"
                        leftIcon={<FileText size={18} />}
                    >
                        View Resume
                    </Button>
                </div>
            </Container>
        </div>
    );
}