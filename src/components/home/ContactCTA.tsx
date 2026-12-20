import { ArrowRight } from "lucide-react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialLinks from "@/components/ui/SocialLinks";

import { ROUTES } from "@/lib/constants";

export default function ContactCTA() {
    return (
        <section
            className="border-t border-border py-16 sm:py-20"
            aria-labelledby="get-in-touch">
            <Container>
                <div className="mx-auto max-w-2xl text-center">
                    <SectionHeading
                        id="get-in-touch"
                        title="Get in Touch"
                        align="center"/>

                    <div className="mt-8 flex justify-center">
                        <Button
                            href={ROUTES.contact}
                            variant="primary"
                            size="lg"
                            rightIcon={<ArrowRight size={18} />}
                        >
                            Contact Me
                        </Button>
                    </div>

                    <SocialLinks
                        align="center"
                        className="mt-6"/>
                </div>
            </Container>
        </section>
    );
}