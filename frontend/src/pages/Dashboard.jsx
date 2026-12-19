import Container from "../components/layout/Container.jsx";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../hooks/useAuth.js";

const tinyLabel = "text-[9px] font-medium uppercase tracking-[0.18em] text-ink-soft";

function DetailRow({ label, value, capitalize = false }) {
    return (
        <div className="flex items-center justify-between gap-4 border-b border-black/10 px-4 py-4 last:border-b-0">
            <dt className="text-sm text-ink-soft">{label}</dt>
            <dd className={`text-right text-sm font-medium text-ink ${capitalize ? "capitalize" : ""}`}>
                {value}
            </dd>
        </div>
    );
}

export default function Dashboard() {
    const { user } = useAuth();
    const created = new Date(user.created_at);
    const initial = (user.username?.[0] ?? "U").toUpperCase();

    const memberSinceShort = created.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
    const memberSinceFull = `${created.toLocaleDateString("en-US")} ${created.toLocaleTimeString("en-US")}`;

    return (
        <Container className="py-6 sm:py-8">
            <h1 className="text-3xl font-bold text-ink">Profile</h1>
            <p className="mt-1 text-sm text-ink-soft">Welcome to Hourglass, {user.username}</p>

            <section className="mt-5 rounded-3xl bg-card p-5 ring-1 ring-black/5 sm:p-7">
                <div className="grid items-center gap-8 md:grid-cols-[17rem_1fr] md:gap-10">
                    {/* Left: ID card */}
                    <div>
                        <article className="overflow-hidden rounded-2xl bg-light ring-1 ring-black/10">
                            <div className="relative overflow-hidden bg-panel px-4 py-4">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 120 60"
                                    className="pointer-events-none absolute -right-4 top-0 h-full w-32 text-white/40"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="0.6"
                                >
                                    <circle cx="90" cy="10" r="14" />
                                    <circle cx="90" cy="10" r="24" />
                                    <circle cx="90" cy="10" r="34" />
                                    <circle cx="90" cy="10" r="44" />
                                </svg>
                                <div className="relative flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-lg font-bold leading-tight text-ink">Hourglass</p>
                                        <p className={`mt-0.5 ${tinyLabel}`}>Study Club</p>
                                    </div>
                                    <span className="rounded-full bg-light px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-ink">
                                        User ID
                                    </span>
                                </div>
                            </div>

                            <div className="px-4 pb-4 pt-4">
                                <div className="flex items-center gap-3">
                                    <div
                                        aria-hidden="true"
                                        className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-panel text-2xl font-medium text-ink"
                                    >
                                        {initial}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate text-lg font-bold text-ink">{user.username}</p>
                                        <span className="mt-1 inline-block rounded-full bg-sage px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-ink">
                                            {user.role}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-5 flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className={tinyLabel}>Bio</p>
                                        <p className="mt-1 text-[11px] leading-snug text-ink-soft">
                                            Add a short bio to introduce yourself.
                                        </p>
                                    </div>
                                    <div className="shrink-0 text-right">
                                        <p className={tinyLabel}>Member since</p>
                                        <p className="mt-1 text-[11px] font-semibold text-ink">{memberSinceShort}</p>
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/10 pt-3">
                                    <p className="text-[10px] text-ink-soft">Let’s lock in… shall we?</p>
                                    <p className={tinyLabel}>Member profile</p>
                                </div>
                            </div>
                        </article>

                        <Button variant="primary" className="mt-3 w-full">
                            Edit ID
                        </Button>
                    </div>

                    {/* Right: account details */}
                    <div>
                        <p className={tinyLabel}>Hourglass account</p>
                        <h2 className="mt-2 text-2xl font-bold text-ink">Your Hourglass ID</h2>
                        <p className="mt-1 text-sm text-ink-soft">Make it yours with a photo and a short bio.</p>

                        <dl className="mt-5 rounded-2xl bg-light ring-1 ring-black/10">
                            <DetailRow label="Username" value={user.username} />
                            <DetailRow label="Role" value={user.role} capitalize />
                            <DetailRow label="Member since" value={memberSinceFull} />
                        </dl>
                    </div>
                </div>
            </section>
        </Container>
    );
}