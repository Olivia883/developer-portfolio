import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import { featuredProjects } from "@/data/projects";
import { ROUTES } from "@/lib/constants";

export default function FeaturedProjects() {
    if (featuredProjects.length === 0) {
        return null;
    }

    return (
        <section
            className="border-t border-border py-16 sm:py-20"
            aria-labelledby="featured-projects">
            <Container>
                <SectionHeading
                    id="featured-projects"
                    title="Featured Projects"
                    description="A selection of my software engineering and development projects."
                />

                {/* Featured project cards */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {featuredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            variant="featured"
                        />
                    ))}
                </div>

                {/* View all projects */}
                <div className="mt-10 flex justify-center">
                    <Button
                        href={ROUTES.projects}
                        variant="outline"
                        size="lg"
                        rightIcon={<ArrowRight size={18} />}
                    >
                        View All Projects
                    </Button>
                </div>
            </Container>
        </section>
    );
}