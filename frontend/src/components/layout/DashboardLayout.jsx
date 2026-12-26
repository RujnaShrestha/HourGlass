import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import Container from "./Container.jsx";
import Footer from "./Footer.jsx";
import { useAuth } from "../../hooks/useAuth.js";

const iconProps = {
    "aria-hidden": "true",
    viewBox: "0 0 24 24",
    className: "size-7",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
};

const iconButton =
    "flex h-10 w-11 items-center justify-center rounded-full text-ink hover:bg-light/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink";

export default function DashboardLayout() {
    const { user, logout, isAdmin } = useAuth();
    const { pathname } = useLocation();
    const isHome = pathname === "/home"; // the Figma home screen has no footer
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    async function handleLogout() {
        await logout();
        navigate("/");
    }

    return (
        <div className="flex min-h-screen flex-col bg-cream text-ink">
            <header>
                <Container className="flex min-h-20 flex-wrap items-start justify-between gap-4 pt-4">
                    <Link to="/" aria-label="Hourglass home">
                        <img src="/logo.png" alt="Hourglass" className="h-14 w-auto sm:h-24" />
                    </Link>

                    <div className="relative">
                        <nav
                            aria-label="Dashboard"
                            className="flex items-center gap-1 rounded-2xl bg-sage px-3 py-2 sm:gap-5 sm:px-4"
                        >
                            {!isAdmin && ( 
                            <NavLink
                                to="/home"
                                aria-label="Home"
                                className={({ isActive }) => `${iconButton} ${isActive ? "bg-light/70" : ""}`}
                            >
                                <svg {...iconProps} fill="currentColor" stroke="none">
                                    <path d="M11 3.3a1.5 1.5 0 0 1 2 0l8.5 7.6c.6.5.2 1.4-.6 1.4H20V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7.7h-.9c-.8 0-1.2-.9-.6-1.4zM9.5 14.5V19h5v-4.5z" fillRule="evenodd" />
                                </svg>
                            </NavLink>
                            )} 
                            <button type="button" aria-label="Calendar" className={iconButton}>
                                <svg {...iconProps}>
                                    <rect x="3" y="4" width="18" height="17" rx="2" />
                                    <path d="M3 8h18M8 2v3M16 2v3" />
                                    <path d="M3 5h18v3H3z" fill="currentColor" />
                                    <text x="12" y="17.5" textAnchor="middle" fontSize="9" fill="currentColor" stroke="none">19</text>
                                </svg>
                            </button>
                            <button type="button" aria-label="Timer" className={iconButton}>
                                <svg {...iconProps} strokeWidth="2.5">
                                    <path d="M7 3h10v3L7 18v3h10v-3l-3-3.6M10 9.6 7 6V3" />
                                    <path d="M9 7h6l-3 3.5z" fill="currentColor" />
                                </svg>
                            </button>
                            <button type="button" aria-label="Tasks" className={iconButton}>
                                <svg {...iconProps}>
                                    <rect x="4" y="4" width="16" height="18" rx="2" />
                                    <rect x="9" y="2" width="6" height="4" rx="1" />
                                    <path d="M7.5 11l1.5 1.5 2.5-3M14 11h3M7.5 17l1.5 1.5 2.5-3M14 17h3" />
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
                                <Link
                                    to="/dashboard"
                                    onClick={() => setMenuOpen(false)}
                                    className="block w-full rounded-xl px-4 py-2 text-left text-sm font-medium text-ink hover:bg-black/5"
                                >
                                    Profile
                                </Link>
                                {isAdmin && (
                                    <Link
                                        to="/admin/users"
                                        onClick={() => setMenuOpen(false)}
                                        className="block w-full rounded-xl px-4 py-2 text-left text-sm font-medium text-ink hover:bg-black/5"
                                    >
                                        Users
                                    </Link>
                                )}
                                {user ? (
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="w-full rounded-xl px-4 py-2 text-left text-sm font-medium text-ink hover:bg-black/5"
                                    >
                                        Log out
                                    </button>
                                ) : (
                                    <Link to="/login" className="block w-full rounded-xl px-4 py-2 text-left text-sm font-medium text-ink hover:bg-black/5">
                                        Log in
                                    </Link>
                                )}
                            </div>
                        )}
                    </div>
                </Container>
            </header>

            <main className="flex flex-1 flex-col">
                <Outlet />
            </main>
            {!isHome && <Footer />}
        </div>
    );
}
