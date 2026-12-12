const variants = {
    primary: "bg-sage text-ink hover:bg-sage-dark focus-visible:ring-ink",
    light: "bg-light text-ink hover:bg-white/70 focus-visible:ring-ink",
    field: "bg-field text-ink hover:bg-sage focus-visible:ring-ink",
    ghost: "text-ink-soft hover:bg-black/5 focus-visible:ring-ink",
};

export default function Button({
    as: Component = "button",
    variant = "primary",
    className = "",
    children,
    type = "button",
    ...props
}) {
    return (
        <Component
            type={Component === "button" ? type : undefined}
            className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant] ?? variants.primary} ${className}`}
            {...props}
        >
            {children}
        </Component>
    );
}
