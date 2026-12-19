import {
    ArrowRight,
    Code2,
    FileText,
} from "lucide-react";

export default function HomePage() {
    return (
        <main className="flex min-h-screen items-center justify-center px-6 py-20">
            <section className="w-full max-w-5xl">
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-accent">
                    <Code2 size={16} />
                    Developer Portfolio
                </div>

                <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
                    Hello, I&apos;m
                </p>

                <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                    Olivia Hunter
                </h1>

                <h2 className="mt-5 text-xl font-medium text-blue-400 sm:text-2xl">
                    Software Engineering Graduate Student
                </h2>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                    Passionate about software engineering, full-stack development, and
                    artificial intelligence. Explore my projects and technical interests.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <button
                        type="button"
                        disabled
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white disabled:opacity-70"
                    >
                        View My Projects
                        <ArrowRight size={18} />
                    </button>

                    <button
                        type="button"
                        disabled
                        className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium text-foreground disabled:opacity-70"
                    >
                        <FileText size={18} />
                        View Resume
                    </button>
                </div>

                <div className="mt-12 flex items-center gap-3 text-sm text-muted">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Development environment configured
                </div>
            </section>
        </main>
    );
}