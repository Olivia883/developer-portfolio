import Container from "@/components/ui/Container";
import { SITE_CONFIG } from "@/lib/constants";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-border bg-background">
            <Container>
                <div className="flex flex-col items-center justify-between gap-3 py-6 text-sm text-muted sm:flex-row">
                    <p>
                        © {currentYear} {SITE_CONFIG.name}
                    </p>

                    <p>
                        Built with Next.js &amp; TypeScript
                    </p>
                </div>
            </Container>
        </footer>
    );
}