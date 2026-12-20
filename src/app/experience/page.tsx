import type { Metadata } from "next";
import {
    ArrowRight,
    CalendarDays,
    MapPin,
    CheckCircle2,
    FileText,
    Mail,
} from "lucide-react";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import {
    professionalExperience,
    technicalExperience,
    transferableSkills,
} from "@/data/experience";
import { getProjectBySlug } from "@/data/projects";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Experience",
    description:
        "Explore Olivia Hunter's professional employment history, software engineering project experience, and transferable professional skills.",
};

export default function ExperiencePage() {
    return (
        <div className="py-16 sm:py-20">
            <Container>
                <SectionHeading
                    title="Experience"
                    description="My professional background, software engineering experience, and transferable skills."
                    level={1}
                />

                {/* Professional employment */}
                <section
                    className="mt-12"
                    aria-labelledby="professional-experience"
                >
                    <SectionHeading
                        id="professional-experience"
                        title="Professional Experience"
                    />

                    <div className="space-y-6">
                        {professionalExperience.map((entry) => {
                            const Icon = entry.icon;

                            return (
                                <Card key={entry.id} padding="lg">
                                    <div className="flex flex-col gap-5 sm:flex-row">
                                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-accent">
                                            <Icon size={30} aria-hidden="true" />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-2xl font-semibold text-foreground">
                                                {entry.title}
                                            </h3>

                                            <p className="mt-2 text-lg font-medium text-accent">
                                                {entry.company}
                                            </p>

                                            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
                                                <span className="inline-flex items-center gap-2">
                                                    <CalendarDays size={17} aria-hidden="true" />
                                                    {entry.startDate} – {entry.endDate}
                                                </span>

                                                <span className="inline-flex items-center gap-2">
                                                    <MapPin size={17} aria-hidden="true" />
                                                    {entry.location}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-6 border-t border-border pt-6">
                                        <p className="leading-relaxed text-muted">
                                            {entry.description}
                                        </p>

                                        {/* Responsibilities */}
                                        <h4 className="mt-7 text-lg font-semibold text-foreground">
                                            Key Responsibilities
                                        </h4>

                                        <ul className="mt-4 space-y-3">
                                            {entry.responsibilities.map((responsibility) => (
                                                <li
                                                    key={responsibility}
                                                    className="flex items-start gap-3"
                                                >
                                                    <CheckCircle2
                                                        size={19}
                                                        className="mt-0.5 shrink-0 text-accent"
                                                        aria-hidden="true"
                                                    />

                                                    <span className="text-sm leading-relaxed text-muted">
                                                        {responsibility}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Professional skills */}
                                        <h4 className="mt-7 text-lg font-semibold text-foreground">
                                            Skills Developed
                                        </h4>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {entry.skills.map((skill) => (
                                                <Badge key={skill}>
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                </section>

                {/* Software engineering project experience */}
                <section
                    className="mt-16"
                    aria-labelledby="software-engineering-experience">
                    <SectionHeading
                        id="software-engineering-experience"
                        title="Software Engineering Experience"
                        description="Hands-on experience gained through academic projects, hackathons, and independent software development."
                    />

                    <div className="grid gap-5 sm:grid-cols-2">
                        {technicalExperience.map((entry) => {
                            const project = getProjectBySlug(entry.projectSlug);

                            if (!project) return null;
                            const Icon = project.icon;

                            return (
                                <Card
                                    key={entry.projectSlug}
                                    hoverable
                                    className="flex h-full flex-col">
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-accent">
                                        <Icon size={26} aria-hidden="true" />
                                    </div>

                                    <h3 className="text-xl font-semibold text-foreground">
                                        {project.title}
                                    </h3>

                                    <p className="mt-2 text-sm font-medium text-accent">
                                        {project.subtitle}
                                    </p>

                                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                                        {entry.description}
                                    </p>

                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {project.technologies.map((technology) => (
                                            <Badge key={technology}>
                                                {technology}
                                            </Badge>
                                        ))}
                                    </div>

                                    <div className="mt-6">
                                        <Button
                                            href={`${ROUTES.projects}/${project.slug}`}
                                            variant="ghost"
                                            rightIcon={<ArrowRight size={16} />}
                                            className="px-0"
                                        >
                                            View Project
                                        </Button>
                                    </div>
                                </Card>
                            );
                        })}
                    </div>

                    <div className="mt-8 flex justify-center">
                        <Button
                            href={ROUTES.projects}
                            variant="outline"
                            rightIcon={<ArrowRight size={18} />}
                        >
                            View All Projects
                        </Button>
                    </div>
                </section>

                {/* Transferable professional skills */}
                <section
                    className="mt-16"
                    aria-labelledby="transferable-skills"
                >
                    <SectionHeading
                        id="transferable-skills"
                        title="Transferable Professional Skills"
                        description="Professional strengths that complement my technical background and approach to software engineering."
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {transferableSkills.map((skill) => {
                            const Icon = skill.icon;

                            return (
                                <Card
                                    key={skill.id}
                                    hoverable
                                    className="h-full"
                                >
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-accent">
                                        <Icon size={25} aria-hidden="true" />
                                    </div>

                                    <h3 className="text-lg font-semibold text-foreground">
                                        {skill.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-relaxed text-muted">
                                        {skill.description}
                                    </p>
                                </Card>
                            );
                        })}
                    </div>
                </section>

                {/* Bottom navigation */}
                <div className="mt-16 flex flex-wrap justify-center gap-3 border-t border-border pt-10">
                    <Button
                        href={ROUTES.resume}
                        variant="primary"
                        leftIcon={<FileText size={18} />}
                    >
                        View Resume
                    </Button>

                    <Button
                        href={ROUTES.skills}
                        variant="outline"
                        rightIcon={<ArrowRight size={18} />}
                    >
                        View Technical Skills
                    </Button>

                    <Button
                        href={ROUTES.contact}
                        variant="outline"
                        leftIcon={<Mail size={18} />}
                    >
                        Contact Me
                    </Button>
                </div>
            </Container>
        </div>
    );
}