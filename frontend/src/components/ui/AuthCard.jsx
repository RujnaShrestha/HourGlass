export default function AuthCard({ title = "Welcome to Hourglass!", subtitle, children, footer }) {
    return (
        <section className="w-full max-w-sm rounded-3xl bg-panel p-6 shadow-sm ring-1 ring-black/5 sm:p-7">
            <h1 className="text-xl font-medium text-ink-soft">{title}</h1>
            <p className="mt-1 flex items-center gap-2 text-lg text-ink-soft">
                {subtitle}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </p>
            <div className="mt-4">{children}</div>
            {footer && <div className="mt-4 text-xs text-ink-soft">{footer}</div>}
        </section>
    );
}
