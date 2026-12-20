import Link from "next/link";
import {
    FileSearch,
    House,
    ArrowRight,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { ROUTES } from "@/lib/constants";

const recoveryLinks = [
    { label: "About Me", href: ROUTES.about },
    { label: "Technical Skills", href: ROUTES.skills },
    { label: "Resume", href: ROUTES.resume },
    { label: "Contact", href: ROUTES.contact },
];

export default function NotFound() {
    return (
        <section
            className="flex min-h-[65vh] items-center py-16 sm:py-24"
            aria-labelledby="not-found-heading"
        >
            <Container size="md">
                <div className="mx-auto max-w-2xl text-center">
                    {/* Error icon */}
                    <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-2xl border border-border bg-primary/10 text-accent">
                        <FileSearch
                            size={48}
                            strokeWidth={1.5}
                            aria-hidden="true"
                        />
                    </div>

                    {/* Error message */}
                    <p className="text-sm font-semibold tracking-widest text-accent">
                        ERROR 404
                    </p>

                    <h1
                        id="not-found-heading"
                        className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
                    >
                        Page Not Found
                    </h1>

                    <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                        The page you are looking for may have been
                        moved, removed, or does not exist.
                        Let&apos;s get you back on track.
                    </p>

                    {/* Primary recovery actions */}
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Button
                            href={ROUTES.home}
                            variant="primary"
                            size="lg"
                            leftIcon={<House size={19} />}
                        >
                            Return Home
                        </Button>

                        <Button
                            href={ROUTES.projects}
                            variant="outline"
                            size="lg"
                            rightIcon={<ArrowRight size={19} />}
                        >
                            View Projects
                        </Button>
                    </div>

                    {/* Additional navigation */}
                    <div className="mt-12 border-t border-border pt-8">
                        <h2 className="text-sm font-medium text-muted">
                            Explore other pages
                        </h2>

                        <nav
                            aria-label="Page recovery navigation"
                            className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3"
                        >
                            {recoveryLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="rounded-sm text-sm font-medium text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>
            </Container>
        </section>
    );
}