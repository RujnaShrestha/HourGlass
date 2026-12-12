export default function FocusCard() {
    return (
        <div className="w-full rounded-3xl bg-panel p-6 shadow-sm ring-1 ring-black/5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-medium uppercase tracking-wide text-ink-soft">Focus session</p>
                <span className="rounded-full bg-light px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-ink-soft">
                    Today · 2 blocks
                </span>
            </div>

            <p className="mt-6 text-center text-6xl font-normal tabular-nums text-black sm:text-7xl">25:00</p>
            <p className="text-center text-sm text-ink">One thing at a time.</p>

            <div
                className="mt-5 h-2.5 overflow-hidden rounded-full bg-track"
                role="progressbar"
                aria-label="Session progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={62}
            >
                <div className="h-full w-[62%] rounded-full bg-lavender" />
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-full bg-light px-4 py-2.5 text-sm text-ink-soft">
                <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-sage" />
                <span className="flex-1">Review today’s notes</span>
                <span>15 min</span>
            </div>

            <p className="mt-5 text-center text-xs text-ink-soft">
                A gentle rhythm for deep work and proper breaks.
            </p>
        </div>
    );
}
