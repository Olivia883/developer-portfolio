import Link from "next/link";
import { LoaderCircle } from "lucide-react";
import type {
    AnchorHTMLAttributes,
    ButtonHTMLAttributes,
    ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import type {
    ButtonVariant,
    ComponentSize,
} from "@/types";

interface BaseButtonProps {
    children: ReactNode;
    variant?: ButtonVariant;
    size?: ComponentSize;
    className?: string;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    fullWidth?: boolean;
}

interface NativeButtonProps
    extends BaseButtonProps,
        Omit<
            ButtonHTMLAttributes<HTMLButtonElement>,
            keyof BaseButtonProps
        > {
    href?: never;
    external?: never;
    loading?: boolean;
}

interface LinkButtonProps
    extends BaseButtonProps,
        Omit<
            AnchorHTMLAttributes<HTMLAnchorElement>,
            keyof BaseButtonProps | "href"
        > {
    href: string;
    external?: boolean;
    loading?: never;
    disabled?: never;
}

type ButtonProps = NativeButtonProps | LinkButtonProps;

const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg " +
    "font-medium whitespace-nowrap transition-colors duration-200 " +
    "focus-visible:outline-none focus-visible:ring-2 " +
    "focus-visible:ring-ring focus-visible:ring-offset-2 " +
    "focus-visible:ring-offset-background " +
    "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
    primary:
        "bg-primary text-primary-foreground hover:bg-primary-hover",
    secondary:
        "bg-surface-hover text-foreground hover:bg-surface",
    outline:
        "border border-border bg-transparent text-foreground hover:bg-surface",
    ghost:
        "bg-transparent text-muted hover:bg-surface hover:text-foreground",
    danger:
        "bg-red-600 text-white hover:bg-red-700",
};

const sizes: Record<ComponentSize, string> = {
    sm: "min-h-9 px-3 py-2 text-sm",
    md: "min-h-11 px-5 py-2.5 text-sm",
    lg: "min-h-12 px-6 py-3 text-base",
};

export default function Button(props: ButtonProps) {
    const {
        children,
        variant = "primary",
        size = "md",
        className,
        leftIcon,
        rightIcon,
        fullWidth = false,
    } = props;

    const classes = cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
    );

    const content = (
        <>
            {leftIcon && (
                <span className="inline-flex shrink-0" aria-hidden="true">
          {leftIcon}
        </span>
            )}

            {children}

            {rightIcon && (
                <span className="inline-flex shrink-0" aria-hidden="true">
          {rightIcon}
        </span>
            )}
        </>
    );

    if (props.href !== undefined) {
        const {
            href,
            external,
            target,
            rel,
            children: _children,
            variant: _variant,
            size: _size,
            className: _className,
            leftIcon: _leftIcon,
            rightIcon: _rightIcon,
            fullWidth: _fullWidth,
            loading: _loading,
            disabled: _disabled,
            ...anchorProps
        } = props;

        if (external) {
            return (
                <a
                    {...anchorProps}
                    href={href}
                    target={target ?? "_blank"}
                    rel={rel ?? "noopener noreferrer"}
                    className={classes}
                >
                    {content}
                </a>
            );
        }

        return (
            <Link
                {...anchorProps}
                href={href}
                target={target}
                rel={rel}
                className={classes}
            >
                {content}
            </Link>
        );
    }

    const {
        loading = false,
        disabled,
        type = "button",
        children: _children,
        variant: _variant,
        size: _size,
        className: _className,
        leftIcon: _leftIcon,
        rightIcon: _rightIcon,
        fullWidth: _fullWidth,
        href: _href,
        external: _external,
        ...buttonProps
    } = props;

    return (
        <button
            {...buttonProps}
            type={type}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
            className={classes}
        >
            {loading ? (
                <>
                    <LoaderCircle
                        size={18}
                        className="animate-spin"
                        aria-hidden="true"
                    />
                    {children}
                </>
            ) : (
                content
            )}
        </button>
    );
}