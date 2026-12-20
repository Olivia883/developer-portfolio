import type { Metadata } from "next";
import {
    Mail,
    ArrowRight,
    ExternalLink,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Connect with Olivia Hunter regarding software engineering opportunities, professional networking, and project collaborations.",
};

export default function ContactPage() {
    const email = SITE_CONFIG.links.email.replace(/^mailto:/i, "");

    const contactMethods = [
        {
            id: "email",
            title: "Email",
            icon: Mail,
            value: email,
            description:
                "Reach out directly regarding professional opportunities, questions, or collaborations.",
            href: `mailto:${email}`,
            action: "Send an Email",
            external: false,
        },
        {
            id: "linkedin",
            title: "LinkedIn",
            icon: FaLinkedin,
            value: SITE_CONFIG.name,
            description:
                "Connect with me professionally and explore my educational and professional background.",
            href: SITE_CONFIG.links.linkedin,
            action: "Connect on LinkedIn",
            external: true,
        },
        {
            id: "github",
            title: "GitHub",
            icon: FaGithub,
            value: SITE_CONFIG.links.github
                .replace(/\/$/, "")
                .split("/")
                .pop(),
            description:
                "Explore my public repositories, software development projects, and technical work.",
            href: SITE_CONFIG.links.github,
            action: "View GitHub Profile",
            external: true,
        },
    ].filter((method) =>
        method.id === "email" ? Boolean(email) : Boolean(method.href)
    );

    return (
        <div className="py-16 sm:py-20">
            <Container>
                <SectionHeading
                    title="Contact Me"
                    description="Feel free to reach out regarding software engineering opportunities, professional connections, or project collaborations."
                    level={1}
                />

                {/* Contact information */}
                <section
                    className="mt-12"
                    aria-labelledby="contact-information"
                >
                    <SectionHeading
                        id="contact-information"
                        title="Contact Information"
                    />

                    <div className="grid gap-5 md:grid-cols-3">
                        {contactMethods.map((method) => {
                            const Icon = method.icon;

                            return (
                                <Card
                                    key={method.id}
                                    hoverable
                                    className="flex h-full flex-col">
                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-accent">
                                        <Icon
                                            size={27}
                                            aria-hidden="true"/>
                                    </div>

                                    <h3 className="text-xl font-semibold text-foreground">
                                        {method.title}
                                    </h3>

                                    <p className="mt-3 break-all text-sm font-medium text-accent">
                                        {method.value}
                                    </p>

                                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                                        {method.description}
                                    </p>

                                    <a
                                        href={method.href}
                                        target={
                                            method.external
                                                ? "_blank"
                                                : undefined
                                        }
                                        rel={
                                            method.external
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-foreground"
                                    >
                                        {method.action}

                                        {method.external ? (
                                            <ExternalLink
                                                size={16}
                                                aria-hidden="true"
                                            />
                                        ) : (
                                            <ArrowRight
                                                size={16}
                                                aria-hidden="true"
                                            />
                                        )}

                                        {method.external && (
                                            <span className="sr-only">
                                                {" "}(opens in a new tab)
                                            </span>
                                        )}
                                    </a>
                                </Card>
                            );
                        })}
                    </div>
                </section>

                {/* Contact call to action */}
                <section
                    className="mt-16"
                    aria-labelledby="lets-connect"
                >
                    <Card padding="lg">
                        <div className="flex flex-col items-center py-5 text-center">
                            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-accent">
                                <Mail
                                    size={30}
                                    aria-hidden="true"
                                />
                            </div>

                            <h2
                                id="lets-connect"
                                className="text-2xl font-semibold text-foreground"
                            >
                                Let&apos;s Connect
                            </h2>

                            <p className="mt-4 max-w-xl leading-relaxed text-muted">
                                I welcome opportunities to connect with
                                software engineers, recruiters, and
                                technology professionals.
                            </p>

                            {email && (
                                <Button
                                    href={`mailto:${email}`}
                                    variant="primary"
                                    leftIcon={<Mail size={18} />}
                                    className="mt-7"
                                >
                                    Send Me an Email
                                </Button>
                            )}
                        </div>
                    </Card>
                </section>
            </Container>
        </div>
    );
}