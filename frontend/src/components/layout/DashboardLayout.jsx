import { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Container from "./Container.jsx";
import Footer from "./Footer.jsx";
import { useAuth } from "../../hooks/useAuth.js";

const iconProps = {
    "aria-hidden": "true",
    viewBox: "0 0 24 24",
    className: "size-6",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
};

const iconButton =
    "flex size-10 items-center justify-center rounded-full text-ink hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink";

export default function DashboardLayout() {
    const { logout, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    async function handleLogout() {
        await logout();
        navigate("/");
    }

    return (
        <div className="flex min-h-screen flex-col bg-cream text-ink">
            <header>
                <Container className="flex min-h-20 items-start justify-between gap-4 pt-4">
                    <Link to="/" aria-label="Hourglass home">
                        <img src="/logo.png" alt="Hourglass" className="h-14 w-auto sm:h-20" />
                    </Link>

                    <div className="relative">
                        <nav
                            aria-label="Dashboard"
                            className="flex items-center gap-1 rounded-2xl bg-sage px-3 py-2 sm:gap-3 sm:px-5"
                        >
                            <Link to="/dashboard" aria-label="Home" className={iconButton}>
                                <svg {...iconProps} fill="currentColor" stroke="none">
                                    <path d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z" />
                                </svg>
                            </Link>
                            <button type="button" aria-label="Calendar" className={iconButton}>
                                <svg {...iconProps}>
                                    <rect x="3" y="5" width="18" height="16" rx="2" />
                                    <path d="M3 10h18M8 3v4M16 3v4" />
                                </svg>
                            </button>
                            <button type="button" aria-label="Timer" className={iconButton}>
                                <svg {...iconProps}>
                                    <path d="M6 3h12M6 21h12M7 3c0 5 4 6 5 9-1 3-5 4-5 9M17 3c0 5-4 6-5 9 1 3 5 4 5 9" />
                                </svg>
                            </button>
                            <button type="button" aria-label="Tasks" className={iconButton}>
                                <svg {...iconProps}>
                                    <rect x="5" y="4" width="14" height="17" rx="2" />
                                    <path d="M9 2h6v4H9zM9 12l1.5 1.5L13 11M9 17l1.5 1.5L13 16" />
                                </svg>
                            </button>
                            <button
                                type="button"
                                aria-label="Menu"
                                aria-expanded={menuOpen}
                                onClick={() => setMenuOpen((open) => !open)}
                                className={iconButton}
                            >
                                <svg {...iconProps} strokeWidth="1.5">
                                    <path d="M4 7h16M4 12h16M4 17h16" />
                                </svg>
                            </button>
                        </nav>

                        {menuOpen && (
                            <div className="absolute right-0 top-full z-10 mt-2 w-40 rounded-2xl bg-card p-2 shadow-sm ring-1 ring-black/5">
                                {isAdmin && (
                                    <Link
                                        to="/admin/users"
                                        onClick={() => setMenuOpen(false)}
                                        className="block w-full rounded-xl px-4 py-2 text-left text-sm font-medium text-ink hover:bg-black/5"
                                    >
                                        Users
                                    </Link>
                                )}
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="w-full rounded-xl px-4 py-2 text-left text-sm font-medium text-ink hover:bg-black/5"
                                >
                                    Log out
                                </button>
                            </div>
                        )}
                    </div>
                </Container>
            </header>

            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
