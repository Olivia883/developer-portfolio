"use client";

import { Search, X } from "lucide-react";

import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export type ProjectFilterCategory = string;

export const PROJECT_FILTER_CATEGORIES = [
    "All",
    ...Array.from(
        new Set(projects.flatMap((project) => project.categories))
    ),
];

interface ProjectFilterProps {
    searchQuery: string;
    selectedCategory: ProjectFilterCategory;
    resultCount: number;
    totalCount: number;
    onSearchChange: (value: string) => void;
    onCategoryChange: (category: ProjectFilterCategory) => void;
    onReset: () => void;
    className?: string;
}

export default function ProjectFilter({
                                          searchQuery,
                                          selectedCategory,
                                          resultCount,
                                          totalCount,
                                          onSearchChange,
                                          onCategoryChange,
                                          onReset,
                                          className,
                                      }: ProjectFilterProps) {
    const hasActiveFilters =
        searchQuery.trim().length > 0 ||
        selectedCategory !== "All";

    return (
        <div className={cn("space-y-5", className)}>
            {/* Search */}
            <div className="relative">
                <label
                    htmlFor="project-search"
                    className="sr-only"
                >
                    Search projects
                </label>

                <Search
                    size={20}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                />

                <input
                    id="project-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) =>
                        onSearchChange(event.target.value)
                    }
                    placeholder="Search projects..."
                    autoComplete="off"
                    className="h-12 w-full rounded-xl border border-border bg-surface pl-12 pr-12 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 [&::-webkit-search-cancel-button]:hidden"
                />

                {searchQuery.length > 0 && (
                    <button
                        type="button"
                        onClick={() => onSearchChange("")}
                        aria-label="Clear project search"
                        className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
                    >
                        <X size={18} aria-hidden="true" />
                    </button>
                )}
            </div>

            {/* Categories */}
            <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap gap-2"
            >
                {PROJECT_FILTER_CATEGORIES.map((category) => {
                    const isSelected =
                        selectedCategory === category;

                    return (
                        <button
                            key={category}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() =>
                                onCategoryChange(category)
                            }
                            className={cn(
                                "rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200",
                                isSelected
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-surface text-muted hover:border-primary/50 hover:text-foreground",
                            )}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            {/* Results and reset */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                    className="text-sm text-muted"
                >
                    {resultCount} of {totalCount}{" "}
                    {totalCount === 1 ? "project" : "projects"}
                </p>

                {hasActiveFilters && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-foreground"
                    >
                        <X size={14} aria-hidden="true" />
                        Clear filters
                    </button>
                )}
            </div>
        </div>
    );
}