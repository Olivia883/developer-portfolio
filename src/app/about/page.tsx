import type { Metadata } from "next";
import {
    ArrowRight,
    FileText,
    GraduationCap,
    BriefcaseBusiness,
    type LucideIcon,
} from "lucide-react";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import {
    aboutProfile,
    technicalInterests,
    workPrinciples,
} from "@/data/about";
import { education } from "@/data/education";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
    title: "About Me",
    description:
        "Learn about Olivia Hunter's educational background, passion for technology, technical interests, work ethic, and professional goals in software engineering.",
};

interface InformationItem {
    id: string;
    title: string;
    icon: LucideIcon;
    description: string;
}

interface InformationGridProps {
    items: InformationItem[];
}

function InformationGrid({ items }: InformationGridProps) {
    return (
        <div className="grid gap-5 sm:grid-cols-2">
            {items.map((item) => {
                const Icon = item.icon;

                return (
                    <Card key={item.id} hoverable className="h-full">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-accent">
                            <Icon size={25} aria-hidden="true" />
                        </div>

                        <h3 className="text-lg font-semibold text-foreground">
                            {item.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-muted">
                            {item.description}
                        </p>
                    </Card>
                );
            })}
        </div>
    );
}

export default function AboutPage() {
    return (
        <div className="py-16 sm:py-20">
            <Container>
                <SectionHeading
                    title="About Me"
                    description="My background, passion for technology, and approach to software engineering."
                    level={1}
                />

                {/* Professional introduction */}
                <section className="mt-10" aria-labelledby="who-i-am">
                    <Card padding="lg">
                        <h2
                            id="who-i-am"
                            className="text-2xl font-semibold text-foreground"
                        >
                            Who I Am
                        </h2>

                        <div className="mt-5 space-y-4">
                            {aboutProfile.introduction.map((paragraph) => (
                                <p
                                    key={paragraph}
                                    className="leading-relaxed text-muted"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <Button
                                href={ROUTES.resume}
                                variant="primary"
                                leftIcon={<FileText size={18} />}
                            >
                                View Resume
                            </Button>

                            <Button
                                href={ROUTES.projects}
                                variant="outline"
                                rightIcon={<ArrowRight size={18} />}
                            >
                                View My Projects
                            </Button>
                        </div>
                    </Card>
                </section>

                {/* Education */}
                <section className="mt-16" aria-labelledby="education">
                    <SectionHeading
                        id="education"
                        title="Education"
                    />

                    <div className="space-y-5">
                        {education.map((entry) => (
                            <Card key={entry.id} hoverable>
                                <div className="flex flex-col gap-4 sm:flex-row">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-accent">
                                        <GraduationCap
                                            size={28}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <h3 className="text-xl font-semibold text-foreground">
                                                {entry.university}
                                            </h3>

                                            <Badge
                                                variant={
                                                    entry.status === "Completed"
                                                        ? "success"
                                                        : "primary"
                                                }
                                            >
                                                {entry.status}
                                            </Badge>
                                        </div>

                                        <p className="mt-2 font-medium text-accent">
                                            {entry.degree}
                                        </p>

                                        <p className="mt-2 text-sm text-muted">
                                            {entry.startDate} – {entry.endDate}
                                        </p>

                                        <p className="mt-4 text-sm leading-relaxed text-muted">
                                            {entry.description}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Technical interests */}
                <section
                    className="mt-16"
                    aria-labelledby="technical-interests">
                    <SectionHeading
                        id="technical-interests"
                        title="Technical Interests"
                    />

                    <InformationGrid items={technicalInterests} />

                    <div className="mt-8 flex justify-center">
                        <Button
                            href={ROUTES.skills}
                            variant="outline"
                            rightIcon={<ArrowRight size={18} />}
                        >
                            View Technical Skills
                        </Button>
                    </div>
                </section>

                {/* Work principles */}
                <section
                    className="mt-16"
                    aria-labelledby="work-principles">
                    <SectionHeading
                        id="work-principles"
                        title="My Approach to Work"
                        description="The principles that guide how I learn, develop software, and approach professional responsibilities."
                    />

                    <InformationGrid items={workPrinciples} />
                </section>

                {/* Professional goals */}
                <section
                    className="mt-16"
                    aria-labelledby="professional-goals">
                    <SectionHeading
                        id="professional-goals"
                        title="Professional Goals"
                    />

                    <Card padding="lg">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-accent">
                            <BriefcaseBusiness
                                size={25}
                                aria-hidden="true"
                            />
                        </div>

                        <div className="space-y-4">
                            {aboutProfile.professionalGoals.map((paragraph) => (
                                <p
                                    key={paragraph}
                                    className="leading-relaxed text-muted"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </Card>

                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Button
                            href={ROUTES.contact}
                            variant="primary"
                            rightIcon={<ArrowRight size={18} />}
                        >
                            Contact Me
                        </Button>

                        <Button
                            href={ROUTES.experience}
                            variant="outline"
                        >
                            View Experience
                        </Button>
                    </div>
                </section>
            </Container>
        </div>
    );
}