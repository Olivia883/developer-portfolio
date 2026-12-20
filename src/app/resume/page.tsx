import type { Metadata } from "next";
import {
    Download,
    ExternalLink,
    FileText,
    ArrowRight,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { ROUTES, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Resume",
    description:
        "View and download Olivia Hunter's resume, including education, technical skills, software engineering projects, and professional experience.",
};

export default function ResumePage() {
    const resumeUrl = SITE_CONFIG.links.resume;

    return (
        <div className="py-16 sm:py-20">
            <Container>
                <SectionHeading
                    title="Resume"
                    description="View or download my resume to learn more about my education, technical skills, projects, and professional experience."
                    level={1}/>

                {/* Resume actions */}
                <div className="mt-8 flex flex-wrap gap-3">
                    <a
                        href={resumeUrl}
                        download="Olivia_Hunter_Resume.pdf"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                    >
                        <Download size={18} aria-hidden="true" />
                        Download Resume
                    </a>

                    <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-hover"
                    >
                        <ExternalLink
                            size={18}
                            aria-hidden="true"
                        />
                        Open PDF
                        <span className="sr-only">
                            {" "}(opens in a new tab)
                        </span>
                    </a>
                </div>

                {/* Embedded resume */}
                <Card padding="none" className="mt-8 overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
                        <div className="flex items-center gap-3">
                            <FileText
                                size={21}
                                className="text-accent"
                                aria-hidden="true"
                            />

                            <span className="text-sm font-medium text-foreground">
                                Olivia Hunter — Resume.pdf
                            </span>
                        </div>

                        <a
                            href={resumeUrl}
                            download="Olivia_Hunter_Resume.pdf"
                            aria-label="Download resume PDF"
                            className="rounded-md p-2 text-muted transition-colors hover:bg-surface-hover hover:text-accent"
                        >
                            <Download size={19} />
                        </a>
                    </div>

                    {/* Desktop PDF viewer */}
                    <div className="hidden bg-surface sm:block">
                        <iframe
                            src={`${resumeUrl}#view=FitH`}
                            title="Olivia Hunter Resume PDF"
                            className="h-[900px] w-full border-0"
                        />
                    </div>

                    {/* Mobile-friendly fallback */}
                    <div className="flex flex-col items-center px-6 py-12 text-center sm:hidden">
                        <FileText
                            size={48}
                            className="mb-5 text-accent"
                            aria-hidden="true"
                        />

                        <h2 className="text-lg font-semibold text-foreground">
                            View My Resume
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-muted">
                            Open or download my resume using
                            your device&apos;s PDF viewer.
                        </p>

                        <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                        >
                            Open Resume
                            <ExternalLink size={16} />
                        </a>
                    </div>
                </Card>

                <p className="mt-4 text-center text-sm text-muted">
                    If the PDF preview does not display correctly, use
                    the Open PDF or Download Resume button above.
                </p>

                {/* Navigation */}
                <div className="mt-10 flex flex-wrap justify-center gap-3">
                    <Button
                        href={ROUTES.projects}
                        variant="outline"
                    >
                        View My Projects
                    </Button>

                    <Button
                        href={ROUTES.contact}
                        variant="primary"
                        rightIcon={<ArrowRight size={18} />}
                    >
                        Contact Me
                    </Button>
                </div>
            </Container>
        </div>
    );
}