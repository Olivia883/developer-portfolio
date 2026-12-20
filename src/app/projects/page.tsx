import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectGrid from "@/components/projects/ProjectGrid";

export const metadata: Metadata = {
    title: "My Projects",
    description:
        "Explore Olivia Hunter's software engineering, artificial intelligence, machine learning, full-stack development, and web development projects.",
};

export default function ProjectsPage() {
    return (
        <section
            className="py-16 sm:py-20"
            aria-labelledby="projects-heading">
            <Container>
                <SectionHeading
                    id="projects-heading"
                    title="My Projects"
                    description="Explore my software engineering and development projects."
                    level={1}
                />

                <ProjectGrid className="mt-10" />
            </Container>
        </section>
    );
}