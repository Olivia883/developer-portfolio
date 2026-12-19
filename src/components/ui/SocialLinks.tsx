import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
    className?: string;
    size?: number;
    align?: "left" | "center" | "right";
}

export default function SocialLinks({
                                        className,
                                        size = 22,
                                        align = "left",
                                    }: SocialLinksProps) {
    const socialLinks = [
        {
            label: "GitHub",
            href: SITE_CONFIG.links.github,
            icon: FaGithub,
            external: true,
        },
        {
            label: "LinkedIn",
            href: SITE_CONFIG.links.linkedin,
            icon: FaLinkedin,
            external: true,
        },
        {
            label: "Email",
            href: SITE_CONFIG.links.email
                ? `mailto:${SITE_CONFIG.links.email.replace(/^mailto:/i, "")}`
                : "",
            icon: Mail,
            external: false,
        },
    ].filter((link) => link.href.length > 0);

    return (
        <div
            role="group"
            aria-label="Social media and contact links"
            className={cn(
                "flex flex-wrap items-center gap-3",
                align === "left" && "justify-start",
                align === "center" && "justify-center",
                align === "right" && "justify-end",
                className,
            )}
        >
            {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                    <a
                        key={link.label}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        aria-label={
                            link.external
                                ? `${link.label} (opens in a new tab)`
                                : "Send me an email"
                        }
                        title={link.label}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:bg-surface hover:text-accent"
                    >
                        <Icon size={size} aria-hidden="true" />
                    </a>
                );
            })}
        </div>
    );
}