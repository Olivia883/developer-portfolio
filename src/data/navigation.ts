import { ROUTES, SITE_CONFIG } from "@/lib/constants";

export interface NavigationItem {
    label: string;
    href: string;
    exact?: boolean;
}

export const MAIN_NAVIGATION: NavigationItem[] = [
    {
        label: "Home",
        href: ROUTES.home,
        exact: true,
    },
    {
        label: "About",
        href: ROUTES.about,
    },
    {
        label: "Projects",
        href: ROUTES.projects,
    },
    {
        label: "Skills",
        href: ROUTES.skills,
    },
    {
        label: "Contact",
        href: ROUTES.contact,
    },
];

export const SOCIAL_NAVIGATION = [
    {
        label: "GitHub",
        href: SITE_CONFIG.links.github,
        external: true,
    },
    {
        label: "LinkedIn",
        href: SITE_CONFIG.links.linkedin,
        external: true,
    },
    {
        label: "Email",
        href: SITE_CONFIG.links.email
            ? `mailto:${SITE_CONFIG.links.email.replace(/^mailto:/i, "")}`
            : "",
        external: false,
    },
].filter((item) => item.href.length > 0);

export function isNavigationActive(
    pathname: string,
    item: NavigationItem,
): boolean {
    if (item.exact || item.href === "/") {
        return pathname === item.href;
    }

    return (
        pathname === item.href ||
        pathname.startsWith(`${item.href}/`)
    );
}