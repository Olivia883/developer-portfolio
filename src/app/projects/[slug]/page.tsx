import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    ExternalLink,
    CheckCircle2,
    Award,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";

import {
    projects,
    getProjectBySlug,
    getRelatedProjects,
} from "@/data/projects";
import { ROUTES } from "@/lib/constants";

interface ProjectDetailsPageProps {
    params: Promise<{
        slug: string;
    }>;
}

// Generate static routes for all portfolio projects.
export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

// Generate individual SEO metadata for each project.
export async function generateMetadata({
                                           params,
                                       }: ProjectDetailsPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    return {
        title: project.title,
        description: project.description,
        keywords: [
            project.title,
            ...project.categories,
            ...project.technologies,
        ],
        openGraph: {
            title: project.title,
            description: project.description,
            type: "website",
        },
    };
}

export default async function ProjectDetailsPage({
                                                     params,
                                                 }: ProjectDetailsPageProps) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const Icon = project.icon;
    const relatedProjects = getRelatedProjects(slug, 3);

    return (
        <div className="py-12 sm:py-16">
            <Container>
                {/* Back navigation */}
                <Button
                    href={ROUTES.projects}
                    variant="ghost"
                    leftIcon={<ArrowLeft size={18} />}
                    className="mb-8"
                >
                    Back to Projects
                </Button>

                {/* Project header */}
                <header>
                    <div className="flex h-52 items-center justify-center rounded-2xl border border-border bg-primary/10 text-accent sm:h-64">
                        <Icon
                            size={80}
                            strokeWidth={1.5}
                            aria-hidden="true"
                        />
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2">
                        {project.categories.map((category) => (
                            <Badge key={category} variant="primary">
                                {category}
                            </Badge>
                        ))}

                        {project.status && (
                            <Badge
                                variant={
                                    project.status === "Completed"
                                        ? "success"
                                        : "outline"
                                }
                            >
                                {project.status}
                            </Badge>
                        )}
                    </div>

                    <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                        {project.title}
                    </h1>

                    <p className="mt-4 text-xl font-medium text-accent">
                        {project.subtitle}
                    </p>

                    <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
                        {project.description}
                    </p>

                    {/* Optional project links */}
                    {(project.githubUrl || project.demoUrl) && (
                        <div className="mt-7 flex flex-wrap gap-3">
                            {project.githubUrl && (
                                <Button
                                    href={project.githubUrl}
                                    variant="outline"
                                    leftIcon={<FaGithub size={18} />}
                                >
                                    View Source Code
                                </Button>
                            )}

                            {project.demoUrl && (
                                <Button
                                    href={project.demoUrl}
                                    variant="primary"
                                    rightIcon={<ExternalLink size={18} />}
                                >
                                    Live Demo
                                </Button>
                            )}
                        </div>
                    )}
                </header>

                {/* Project overview */}
                <section
                    className="mt-12 border-t border-border pt-12"
                    aria-labelledby="project-overview"
                >
                    <SectionHeading
                        id="project-overview"
                        title="Project Overview"
                    />

                    <Card padding="lg">
                        <p className="whitespace-pre-line leading-relaxed text-muted">
                            {project.longDescription}
                        </p>
                    </Card>
                </section>

                {/* Technologies */}
                {project.technologies.length > 0 && (
                    <section
                        className="mt-12"
                        aria-labelledby="project-technologies"
                    >
                        <SectionHeading
                            id="project-technologies"
                            title="Technologies Used"
                        />

                        <Card>
                            <div className="flex flex-wrap gap-3">
                                {project.technologies.map((technology) => (
                                    <Badge
                                        key={technology}
                                        size="md"
                                        variant="outline"
                                    >
                                        {technology}
                                    </Badge>
                                ))}
                            </div>
                        </Card>
                    </section>
                )}

                {/* Key features */}
                {project.features.length > 0 && (
                    <section
                        className="mt-12"
                        aria-labelledby="project-features"
                    >
                        <SectionHeading
                            id="project-features"
                            title="Key Features"
                        />

                        <Card padding="lg">
                            <ul className="space-y-4">
                                {project.features.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2
                                            size={20}
                                            className="mt-0.5 shrink-0 text-accent"
                                            aria-hidden="true"
                                        />

                                        <span className="leading-relaxed text-muted">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </section>
                )}

                {/* Results and achievements */}
                {project.highlights.length > 0 && (
                    <section
                        className="mt-12"
                        aria-labelledby="project-highlights"
                    >
                        <SectionHeading
                            id="project-highlights"
                            title="Project Highlights"
                        />

                        <div className="grid gap-4 sm:grid-cols-2">
                            {project.highlights.map((highlight) => (
                                <Card
                                    key={highlight}
                                    className="h-full"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-accent">
                                            <Award
                                                size={22}
                                                aria-hidden="true"
                                            />
                                        </div>

                                        <p className="leading-relaxed text-muted">
                                            {highlight}
                                        </p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </section>
                )}

                {/* Related projects */}
                {relatedProjects.length > 0 && (
                    <section
                        className="mt-16 border-t border-border pt-12"
                        aria-labelledby="related-projects"
                    >
                        <SectionHeading
                            id="related-projects"
                            title="Related Projects"
                            description="Explore more of my software engineering and development projects."
                        />

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {relatedProjects.map((relatedProject) => (
                                <ProjectCard
                                    key={relatedProject.id}
                                    project={relatedProject}
                                    variant="compact"
                                />
                            ))}
                        </div>
                    </section>
                )}

                {/* Bottom navigation */}
                <div className="mt-12 flex flex-wrap justify-center gap-3">
                    <Button
                        href={ROUTES.projects}
                        variant="outline"
                        leftIcon={<ArrowLeft size={18} />}
                    >
                        View All Projects
                    </Button>

                    <Button
                        href={ROUTES.contact}
                        variant="primary"
                        rightIcon={<ArrowRight size={18} />}
                    >
                        Contact Me
                    </Button>
                </div>
            </Container>
        </div>
    );
}