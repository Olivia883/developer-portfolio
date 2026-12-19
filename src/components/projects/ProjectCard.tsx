import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import type { PortfolioProject } from "@/data/projects";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
    project: PortfolioProject;
    variant?: "featured" | "compact";
    className?: string;
}

export default function ProjectCard({
                                        project,
                                        variant = "featured",
                                        className,
                                    }: ProjectCardProps) {
    const Icon = project.icon;
    const projectUrl = `${ROUTES.projects}/${project.slug}`;
    const isCompact = variant === "compact";

    return (
        <Card
            hoverable
            padding="none"
            className={cn(
                "group relative flex h-full flex-col overflow-hidden",
                className,
            )}
        >
            <div className="flex h-full flex-col p-5">
                {/* Project visual */}
                <div
                    className={cn(
                        "flex items-center justify-center rounded-lg bg-primary/10 text-accent",
                        "transition-colors duration-200 group-hover:bg-primary/15",
                        isCompact ? "h-32" : "h-40",
                    )}
                >
                    <Icon
                        size={isCompact ? 36 : 48}
                        strokeWidth={1.7}
                        aria-hidden="true"
                    />
                </div>

                {/* Project information */}
                <div className="mt-5 flex flex-1 flex-col">
                    <h3 className="text-lg font-semibold leading-snug text-foreground">
                        <Link
                            href={projectUrl}
                            className="transition-colors hover:text-accent after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
                        >
                            {project.title}
                        </Link>
                    </h3>

                    {isCompact ? (
                        <p className="mt-2 text-sm text-muted">
                            {project.category}
                        </p>
                    ) : (
                        <>
                            <p className="mt-3 text-sm leading-relaxed text-muted">
                                {project.description}
                            </p>

                            {/* Technology badges */}
                            <div className="mt-4 flex flex-wrap gap-2">
                                {project.technologies
                                    .slice(0, 3)
                                    .map((technology) => (
                                        <Badge
                                            key={technology}
                                            size="sm"
                                        >
                                            {technology}
                                        </Badge>
                                    ))}
                            </div>

                            {/* Project details link indicator */}
                            <div className="mt-auto pt-6">
                                <span
                                    aria-hidden="true"
                                    className="inline-flex items-center gap-2 text-sm font-medium text-accent"
                                >
                                    View Project

                                    <ArrowRight
                                        size={16}
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                </span>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </Card>
    );
}