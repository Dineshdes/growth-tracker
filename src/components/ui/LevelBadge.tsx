import { clsx } from "clsx";

interface BadgeProps {
    level: string;
    className?: string;
}

export function LevelBadge({ level, className }: BadgeProps) {
    const getStyle = (lvl: string) => {
        switch (lvl?.toUpperCase()) {
            case "L1":
            case "BASIC":
                return "bg-[var(--background-secondary)] text-[var(--foreground)] border border-[var(--border-dark)] font-medium";
            case "L2":
            case "FUNCTIONAL":
                return "bg-[var(--border-light)] text-[var(--foreground)] border border-[var(--foreground-muted)] font-bold";
            case "L3":
            case "PROFICIENT":
                return "bg-[var(--foreground-muted)] text-[var(--background)] border border-[var(--foreground-muted)]";
            case "L4":
            case "EXPERT":
            case "LEADING":
                return "bg-[var(--foreground)] text-[var(--background)] border border-[var(--foreground)]";
            default:
                return "bg-transparent text-[var(--foreground-muted)] border border-[var(--border)] border-dashed";
        }
    };

    const style = getStyle(level);

    return (
        <span
            className={clsx(
                "inline-flex items-center justify-center rounded px-2.5 py-1 text-xs font-semibold tracking-wide",
                style,
                className
            )}
        >
            {level}
        </span>
    );
}
