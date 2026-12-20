"use client";

import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";

import Button from "@/components/ui/Button";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectFilter, {
    type ProjectFilterCategory,
} from "@/components/projects/ProjectFilter";

import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectGridProps {
    className?: string;
}

export default function ProjectGrid({
                                        className,
                                    }: ProjectGridProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] =
        useState<ProjectFilterCategory>("All");

    const filteredProjects = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return projects.filter((project) => {
            const matchesCategory =
                selectedCategory === "All" ||
                project.categories.some(
                    (category) => category === selectedCategory
                );

            const searchableContent = [
                project.title,
                project.subtitle,
                project.description,
                project.longDescription,
                ...project.categories,
                ...project.technologies,
                ...project.features,
            ]
                .join(" ")
                .toLowerCase();

            const matchesSearch =
                query.length === 0 ||
                query
                    .split(/\s+/)
                    .every((word) =>
                        searchableContent.includes(word)
                    );

            return matchesCategory && matchesSearch;
        });
    }, [searchQuery, selectedCategory]);

    function resetFilters() {
        setSearchQuery("");
        setSelectedCategory("All");
    }

    return (
        <div className={cn("space-y-6", className)}>
            <ProjectFilter
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                resultCount={filteredProjects.length}
                totalCount={projects.length}
                onSearchChange={setSearchQuery}
                onCategoryChange={setSelectedCategory}
                onReset={resetFilters}/>

            {filteredProjects.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            variant="compact"
                        />
                    ))}
                </div>
            ) : (
                <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-12 text-center">
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-accent">
                        <SearchX
                            size={30}
                            aria-hidden="true"
                        />
                    </div>

                    <h2 className="text-xl font-semibold text-foreground">
                        No projects found
                    </h2>

                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                        Try a different search term or select
                        another project category.
                    </p>

                    <Button
                        type="button"
                        variant="outline"
                        className="mt-6"
                        onClick={resetFilters}
                    >
                        Clear filters
                    </Button>
                </div>
            )}
        </div>
    );
}