export default function Input({
    id,
    name,
    label,
    error,
    hint,
    className = "",
    ...props
}) {
    return (
        <div className="flex flex-col gap-1">
            {label && (
                <label htmlFor={id} className="text-xs font-medium text-ink-soft">
                    {label}
                </label>
            )}
            <input
                id={id}
                name={name}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
                className={`min-h-11 w-full rounded-xl border bg-field px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-ink-soft/80 focus:border-ink focus:ring-2 focus:ring-lavender ${error ? "border-red-600" : "border-transparent"} ${className}`}
                {...props}
            />
            {hint && !error && (
                <p id={`${id}-hint`} className="px-1 text-xs text-ink-soft">{hint}</p>
            )}
            {error && (
                <p id={`${id}-error`} className="px-1 text-xs text-red-800">
                    {error}
                </p>
            )}
        </div>
    );
}
