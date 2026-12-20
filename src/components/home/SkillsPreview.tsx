import { ArrowRight } from "lucide-react";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Card, {
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

import { skillGroups } from "@/data/skills";
import { ROUTES } from "@/lib/constants";

export default function SkillsPreview() {
    return (
        <section
            className="border-t border-border py-16 sm:py-20"
            aria-labelledby="technical-skills">
            <Container>
                <SectionHeading
                    id="technical-skills"
                    title="Technical Skills"/>

                <div className="grid gap-5 sm:grid-cols-2">
                    {skillGroups.map((group) => {
                        const Icon = group.icon;
                        return (
                            <Card
                                key={group.id}
                                hoverable
                                className="h-full">
                                <CardHeader>
                                    <Icon
                                        size={28}
                                        className="mb-3 text-accent"
                                        aria-hidden="true"/>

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

                <div className="mt-10 flex justify-center">
                    <Button
                        href={ROUTES.skills}
                        variant="outline"
                        size="lg"
                        rightIcon={<ArrowRight size={18} />}
                    >
                        View All Skills
                    </Button>
                </div>
            </Container>
        </section>
    );
}