import { ArrowRight, FileText } from "lucide-react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";

import { ROUTES, SITE_CONFIG } from "@/lib/constants";

export default function Hero() {
    return (
        <section
            className="py-20 sm:py-28"
            aria-labelledby="hero-heading">
            <Container>
                <h1
                    id="hero-heading"
                    className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
                >
                    {SITE_CONFIG.name}
                </h1>

                <h2 className="mt-5 text-xl font-medium text-accent sm:text-2xl">
                    {SITE_CONFIG.role}
                </h2>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                    {SITE_CONFIG.introduction}
                </p>

                {/* Primary actions */}
                <div className="mt-10 flex flex-wrap gap-4">
                    <Button
                        href={ROUTES.projects}
                        variant="primary"
                        size="lg"
                        rightIcon={<ArrowRight size={18} />}
                    >
                        View My Projects
                    </Button>

                    <Button
                        href={ROUTES.resume}
                        variant="outline"
                        size="lg"
                        leftIcon={<FileText size={18} />}
                    >
                        View Resume
                    </Button>
                </div>

                {/* Social media and contact links */}
                <SocialLinks className="mt-6" />
            </Container>
        </section>
    );
}