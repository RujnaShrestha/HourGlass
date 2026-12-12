import { Link, useNavigate } from "react-router-dom";
import Container from "./Container.jsx";
import Button from "../ui/Button.jsx";
import { useAuth } from "../../hooks/useAuth.js";

const linkClass = "rounded-full px-3 py-2 text-sm font-medium text-ink hover:bg-black/5 sm:px-4";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();
        navigate("/");
    }

    return (
        <header>
            <Container className="flex min-h-20 items-center justify-between gap-4">
                <Link to="/" aria-label="Hourglass home">
                    <img src="/logo.png" alt="Hourglass" className="h-12 w-auto sm:h-14" />
                </Link>

                <nav
                    aria-label="Main"
                    className="flex items-center gap-1 rounded-full bg-sage p-1.5"
                >
                    <Link to="/#features" className={linkClass}>
                        Features
                    </Link>
                    <Link to="/#about" className={linkClass}>
                        About
                    </Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" className={linkClass}>
                                Dashboard
                            </Link>
                            <Button variant="light" onClick={handleLogout} className="min-h-9 px-4">
                                Log out
                            </Button>
                        </>
                    ) : (
                        <Button as={Link} to="/register" variant="light" className="min-h-9 px-4">
                            Get started
                        </Button>
                    )}
                </nav>
            </Container>
        </header>
    );
}
